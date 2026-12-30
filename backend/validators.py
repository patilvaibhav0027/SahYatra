import re
from datetime import datetime, timedelta


def clean_text(value: str) -> str:
    return re.sub(r"\s+", " ", str(value or "")).strip()


def is_meaningful_text(value: str, min_len: int = 2) -> bool:
    cleaned = clean_text(value)
    return len(cleaned) >= min_len and bool(re.search(r"[A-Za-z0-9]", cleaned))


def is_valid_emp_id(value: str) -> bool:
    return bool(re.fullmatch(r"[A-Za-z0-9-]{4,12}", clean_text(value)))


def is_valid_email(value: str) -> bool:
    email = clean_text(value).lower()
    return bool(re.fullmatch(r"[^\s@]+@[^\s@]+\.[^\s@]+", email))


def is_valid_phone(value: str) -> bool:
    raw = clean_text(value)
    digits = re.sub(r"\D", "", raw)
    return bool(re.fullmatch(r"[+]?[0-9\s-]{10,15}", raw)) and 10 <= len(digits) <= 15


def is_strong_password(value: str) -> bool:
    pwd = str(value or "")
    return 8 <= len(pwd) <= 64 and bool(re.search(r"[A-Za-z]", pwd)) and bool(re.search(r"[0-9]", pwd))


def is_valid_plate(value: str) -> bool:
    compact = re.sub(r"[\s-]+", "", clean_text(value)).upper()
    if len(compact) < 6 or len(compact) > 15:
        return False
    standard_indian = re.fullmatch(r"[A-Z]{2}[0-9]{1,2}[A-Z]{0,3}[0-9]{1,4}", compact)
    bh_series = re.fullmatch(r"[0-9]{2}BH[0-9]{4}[A-Z]{1,2}", compact)
    return bool(standard_indian or bh_series)


def is_valid_license(value: str) -> bool:
    lic = clean_text(value).upper()
    return 8 <= len(lic) <= 20 and bool(re.fullmatch(r"[A-Z]{2}[0-9A-Z-]{6,18}", lic))


def is_future_datetime(date_str: str, time_str: str) -> bool:
    if not date_str or not time_str:
        return False
    try:
        target = datetime.strptime(f"{date_str} {time_str}", "%Y-%m-%d %H:%M")
    except ValueError:
        return False
    return target >= datetime.now() - timedelta(minutes=1)


def seat_limit_for_type(vehicle_type: str) -> int:
    return 1 if vehicle_type == "Two-Wheeler" else 6
