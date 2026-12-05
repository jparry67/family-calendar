from flask import Flask, send_from_directory
import os

app = Flask(__name__, static_folder=os.path.abspath("frontend/dist"), static_url_path="/")

@app.route("/api/health")
def health():
    return {"status": "ok", "message": "Hello from Flask!"}

@app.route("/", defaults={"path": ""})
@app.route("/<path:path>")
def serve(path):
    return send_from_directory(app.static_folder, "index.html")

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=2027)
