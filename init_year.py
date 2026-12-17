"""
init_year.py — Initialize a year in day_contents.json with US holidays + birthdays.

Usage:
    python init_year.py 2028        # creates fresh 2028 entry with all holidays + birthdays
    python init_year.py 2027        # merges missing holidays/birthdays into existing 2027 data

All holidays are computed locally (no external API).

Federal US holidays:
  MLK Day, Presidents' Day, Memorial Day, Juneteenth, Independence Day,
  Labor Day, Columbus Day, Veterans Day, Thanksgiving, Christmas

Cultural holidays:
  Valentine's Day, St. Patrick's Day, Mother's Day, Father's Day,
  Halloween, Easter (via dateutil), Dia de los Muertos, Christmas Eve,
  New Year's Eve
"""

import json, sys, os
from dateutil.easter import easter as dateutil_easter

DATA_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "day_contents.json")

# ── Holiday definitions ──
# (month, day, name) — 1-based month, 1-based day

_FIXED_CULTURAL = [
    (2, 14, "Valentine's Day"),
    (3, 17, "St. Patrick's Day"),
    (11, 2, "Día de los Muertos"),
    (1, 6, "D\u00eda de los Reyes"),
    (10, 31, "Halloween"),
    (12, 24, "Christmas Eve"),
    (12, 31, "New Year's Eve"),
]

_FIXED = [
    (1, 1, "New Year's Day"),
    (6, 19, "Juneteenth"),
    (7, 4, "Independence Day"),
    (11, 11, "Veterans Day"),
    (12, 25, "Christmas"),
]


def _nth_weekday(year, month, weekday, n):
    """Return (month, day) of the nth occurrence of weekday (0=Mon) in month."""
    import datetime
    first = datetime.date(year, month, 1)
    days_to_first = (weekday - first.weekday() + 7) % 7
    d = first + datetime.timedelta(days=days_to_first + 7 * (n - 1))
    return (d.month, d.day)


def _last_weekday(year, month, weekday):
    """Return (month, day) of the last occurrence of weekday (0=Mon) in month."""
    import datetime
    next_month = 1 if month == 12 else month + 1
    next_year = year + (1 if month == 12 else 0)
    last = datetime.date(next_year, next_month, 1) - datetime.timedelta(days=1)
    while last.weekday() != weekday:
        last -= datetime.timedelta(days=1)
    return (last.month, last.day)


def _add_holiday(holidays, month, day, name):
    key = str(day)
    existing = holidays.setdefault(str(month), {}).get(key)
    if existing:
        holidays[str(month)][key] = existing + "\n" + name
    else:
        holidays[str(month)][key] = name


def fetch_holidays(year):
    import datetime
    holidays = {}

    for month, day, name in _FIXED:
        _add_holiday(holidays, month - 1, day, name)

    for month, day, name in _FIXED_CULTURAL:
        _add_holiday(holidays, month - 1, day, name)

    # Floating federal holidays
    _add_holiday(holidays, 0, _nth_weekday(year, 1, 0, 3)[1], "Martin Luther King Jr. Day")
    _add_holiday(holidays, 1, _nth_weekday(year, 2, 0, 3)[1], "Presidents' Day")
    _add_holiday(holidays, 4, _last_weekday(year, 5, 0)[1], "Memorial Day")
    _add_holiday(holidays, 8, _nth_weekday(year, 9, 0, 1)[1], "Labor Day")
    _add_holiday(holidays, 9, _nth_weekday(year, 10, 0, 2)[1], "Columbus Day")
    _add_holiday(holidays, 4, _nth_weekday(year, 5, 0, 2)[1], "Mother's Day")
    _add_holiday(holidays, 5, _nth_weekday(year, 6, 0, 3)[1], "Father's Day")
    _add_holiday(holidays, 10, _nth_weekday(year, 11, 4, 4)[1], "Thanksgiving")

    # Easter — dateutil handles the complex ecclesiastical calculation
    e_date = dateutil_easter(year)  # returns a datetime.date (always a Sunday)
    holidays.setdefault(str(e_date.month - 1), {})[str(e_date.day)] = "Easter"

    return holidays


def build_birthdays_for_year(birthdays):
    result = {}
    if not birthdays:
        return result
    for month_str, day_map in birthdays.items():
        for day_str, names in day_map.items():
            for name in names.split(", "):
                name = name.strip()
                if not name:
                    continue
                label = f"{name}'s Birthday!"
                m = str(int(month_str))
                d = str(int(day_str))
                if m not in result:
                    result[m] = {}
                existing = result[m].get(d, "")
                if existing and label not in existing:
                    result[m][d] = existing + "\n" + label
                else:
                    result[m][d] = label
    return result


def main():
    if len(sys.argv) < 2:
        print("Usage: python init_year.py <year>")
        sys.exit(1)

    year = int(sys.argv[1])
    data = load()
    birthdays = data.get("birthdays", {})

    holidays = fetch_holidays(year)
    birthday_entries = build_birthdays_for_year(birthdays)

    # Build merged cells: holidays + birthdays
    merged = {}
    all_months = set(holidays.keys()) | set(birthday_entries.keys())
    for month in all_months:
        h = holidays.get(month, {})
        b = birthday_entries.get(month, {})
        all_days = set(h.keys()) | set(b.keys())
        for day in all_days:
            parts = []
            if h.get(day):
                parts.append(h[day])
            if b.get(day):
                parts.append(b[day])
            merged.setdefault(month, {})[day] = "\n".join(parts)

    if str(year) not in data:
        data[str(year)] = merged
    else:
        existing = data[str(year)]
        for month, day_map in merged.items():
            for day, content in day_map.items():
                existing_month = existing.get(month, {})
                existing_val = existing_month.get(day, "")
                existing_lines = set(l.strip() for l in existing_val.split("\n") if l.strip())
                new_lines = set(l.strip() for l in content.split("\n") if l.strip())
                missing = new_lines - existing_lines
                if missing:
                    if existing_val:
                        existing_month[day] = existing_val.strip() + "\n" + "\n".join(missing)
                    else:
                        existing_month[day] = "\n".join(new_lines)
            existing[month] = existing_month
        data[str(year)] = existing

    save(data)
    print(f"Initialized {year} in {DATA_FILE}")
    year_data = data.get(str(year), {})
    for month in sorted(year_data.keys(), key=int):
        for day in sorted(year_data[month].keys(), key=int):
            val = year_data[month][day]
            print(f"  {int(month)+1:02d}/{int(day):02d}: {val.replace(chr(10), ' | ')}")


def load():
    if os.path.exists(DATA_FILE):
        with open(DATA_FILE) as f:
            return json.load(f)
    return {}


def save(data):
    with open(DATA_FILE, "w") as f:
        json.dump(data, f, indent=2)


if __name__ == "__main__":
    main()
