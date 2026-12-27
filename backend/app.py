from flask import Flask, send_from_directory, jsonify, request
from flask_socketio import SocketIO
import json
import os
import fcntl
import logging
import sys

# Configure logging to flush every line
logging.basicConfig(
    stream=sys.stdout,
    level=logging.INFO,
    format='%(asctime)s [%(levelname)s] %(message)s',
)
log = logging.getLogger(__name__)

app = Flask(__name__, static_folder=os.path.abspath("frontend/dist"), static_url_path="/")
socketio = SocketIO(app, cors_allowed_origins="*")

DATA_FILE = os.path.join("/app", "day_contents.json")
lock_file = None

def _get_lock_fd():
    global lock_file
    if lock_file is None or lock_file.closed:
        lock_path = DATA_FILE + ".lock"
        lock_file = open(lock_path, "w")
    return lock_file

def _ensure_family_file():
    """Create family_members.json with [] if it doesn't exist (fixes Docker bind-mount directory issue)."""
    fp = os.path.join("/app", "family_members.json")
    if os.path.isdir(fp):
        # Docker created a directory instead of a file — remove it and write the file.
        try:
            os.rmdir(fp)
        except OSError:
            log.warning(f"Could not remove directory {fp}, will try writing inside it")
    if not os.path.exists(fp):
        try:
            with open(fp, "w") as f:
                json.dump([], f)
            log.info(f"Initialized empty family_members.json")
        except OSError as e:
            log.error(f"Could not initialize family_members.json: {e}")

def load_data():
    try:
        if os.path.exists(DATA_FILE):
            with open(DATA_FILE, "r") as f:
                return json.load(f)
    except (json.JSONDecodeError, IOError, OSError) as e:
        log.error(f"Error loading data: {e}")
    return {}

def save_data(data):
    try:
        fd = _get_lock_fd()
        fcntl.flock(fd, fcntl.LOCK_EX)
        try:
            with open(DATA_FILE, "w") as f:
                json.dump(data, f, indent=2)
        finally:
            fcntl.flock(fd, fcntl.LOCK_UN)
    except (IOError, OSError) as e:
        log.error(f"Error saving data: {e}")

def persist_day(data):
    year = data.get("year") if data else None
    month = data.get("month") if data else None
    day = data.get("day") if data else None
    value = data.get("value") if data else None
    if year is None or month is None or day is None:
        log.warning(f"persist_day: missing keys in {data}")
        return None
    contents = load_data()
    if str(year) not in contents:
        contents[str(year)] = {}
    if str(month) not in contents[str(year)]:
        contents[str(year)][str(month)] = {}
    contents[str(year)][str(month)][str(day)] = value
    save_data(contents)
    log.info(f"persisted: year={year}, month={month}, day={day}, value='{value}'")
    return contents

# ── REST API (GET only) ──

@app.route("/api/day-contents", methods=["GET"])
def api_get_day_contents():
    log.info("REST GET /api/day-contents")
    return jsonify(load_data())


@app.route("/api/family-members")
def api_get_family_members():
    fp = os.path.join("/app", "family_members.json")
    try:
        with open(fp, "r") as f:
            members = json.load(f)
            log.info(f"REST GET /api/family-members: {len(members)} members")
            return jsonify(members)
    except (FileNotFoundError, json.JSONDecodeError, IOError, OSError) as e:
        log.error(f"Error loading family members: {e}")
        return jsonify([]), 404

@app.route("/api/family-members", methods=["PUT"])
def api_update_family_members():
    fp = os.path.join("/app", "family_members.json")
    try:
        members = request.get_json()
        if not isinstance(members, list):
            return jsonify({"error": "Expected a list of members"}), 400
        with open(fp, "w") as f:
            json.dump(members, f, indent=2)
        log.info(f"REST PUT /api/family-members: saved {len(members)} members")
        return jsonify(members), 200
    except (FileNotFoundError, json.JSONDecodeError, IOError, OSError) as e:
        log.error(f"Error saving family members: {e}")
        return jsonify({"error": str(e)}), 500

@app.route("/api/health")
def health():
    return {"status": "ok", "message": "Hello from Flask!"}

@app.route("/", defaults={"path": ""})
@app.route("/<path:path>")
def serve(path):
    log.info(f"Serve: {path}")
    return send_from_directory(app.static_folder, "index.html")

# ── WebSocket ──

@socketio.on("connect")
def handle_connect(sid):
    log.info(f"WS connect: sid={sid}")

@socketio.on("disconnect")
def handle_disconnect(sid):
    log.info(f"WS disconnect: sid={sid}")

@socketio.on("request_state")
def handle_request_state(sid, year=None):
    log.info(f"WS request_state: sid={sid}, year={year}")
    state = load_data()
    log.info(f"WS sending initial_state to {sid}")
    socketio.emit("initial_state", state, to=sid)

@socketio.on("day_update")
def handle_day_update(*args):
    if args and isinstance(args[0], dict):
        payload = args[0]
        sid = "unknown"
    elif args:
        remaining = args[1:]
        if len(remaining) >= 3:
            year, month, day = remaining[0], remaining[1], remaining[2]
            value = remaining[3] if len(remaining) > 3 else None
            payload = {"year": year, "month": month, "day": day, "value": value}
        else:
            log.warning(f"day_update: not enough remaining args after sid: {remaining}")
            payload = None
    else:
        payload = None

    if payload:
        persist_day(payload)
        try:
            socketio.emit("day_updated", payload, include_self=False)
        except Exception as e:
            log.error(f"WS emit error: {e}")

if __name__ == "__main__":
    _ensure_family_file()
    port = int(os.environ.get("YEAR", 2027))
    log.info(f"Starting Flask-SocketIO server on 0.0.0.0:{port}")
    socketio.run(app, host="0.0.0.0", port=port)
