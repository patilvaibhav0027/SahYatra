import os
import random
import string
from datetime import datetime
from pathlib import Path

from dotenv import load_dotenv
from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
from werkzeug.security import generate_password_hash

import db
import validators as V

BASE_DIR = Path(__file__).resolve().parent
ROOT_DIR = BASE_DIR.parent

load_dotenv(BASE_DIR / ".env")

app = Flask(__name__, static_folder=str(ROOT_DIR), static_url_path="")
app.secret_key = os.getenv("SECRET_KEY", "sahyatra-local-dev-key-2026")
CORS(app)

db.init_db()


def _add_history(state: dict, category: str, action: str, details: str, status: str) -> None:
    state.setdefault("history", []).insert(
        0,
        {
            "id": f"HIS-{int(datetime.now().timestamp() * 1000)}",
            "timestamp": datetime.now().isoformat(),
            "category": category,
            "action": action,
            "details": details,
            "status": status,
        },
    )
    state["history"] = state["history"][:60]


# === Static HTML/CSS/JS Frontend Serving ===
@app.route("/")
def serve_index():
    return send_from_directory(str(ROOT_DIR), "index.html")


@app.route("/<path:filename>")
def serve_static(filename: str):
    target = ROOT_DIR / filename
    if target.is_file():
        return send_from_directory(str(ROOT_DIR), filename)
    return jsonify({"error": "Not found"}), 404


# === Health & Full State ===
@app.route("/api/health", methods=["GET"])
def health():
    status_info = db.check_db_health()
    http_code = 200 if status_info.get("db_connected") else 503
    return (
        jsonify(
            {
                "status": "ok" if status_info.get("db_connected") else "degraded",
                "db_engine": status_info.get("db_engine", os.getenv("DB_ENGINE", "sqlite")),
                "db_connected": status_info.get("db_connected", False),
                "database": status_info.get("database"),
                "error": status_info.get("error"),
                "timestamp": datetime.now().isoformat(),
            }
        ),
        http_code,
    )


@app.route("/api/state", methods=["GET", "PUT"])
def api_state():
    if request.method == "GET":
        return jsonify(db.get_full_state())
    payload = request.get_json(silent=True) or {}
    if not isinstance(payload, dict) or "user" not in payload:
        return jsonify({"error": "Invalid state payload"}), 400
    saved = db.save_full_state(payload)
    return jsonify(saved)


@app.route("/api/state/reset", methods=["POST"])
def api_state_reset():
    return jsonify(db.reset_state())


# === Auth Endpoints ===
@app.route("/api/auth/login", methods=["POST"])
def api_login():
    data = request.get_json(silent=True) or {}
    emp_id = V.clean_text(data.get("employeeId")).upper()
    email = V.clean_text(data.get("email")).lower()
    password = str(data.get("password") or "")

    if not V.is_valid_emp_id(emp_id):
        return jsonify({"error": "Invalid Employee ID (4-12 alphanumeric/hyphen chars)."}), 400
    if not V.is_valid_email(email):
        return jsonify({"error": "Invalid corporate email address."}), 400
    if not V.is_strong_password(password):
        return jsonify({"error": "Password must be 8-64 chars with a letter and a number."}), 400

    state = db.get_full_state()
    state["user"]["employeeId"] = emp_id
    state["user"]["emp_email"] = email
    state["user"]["signed_in"] = True
    _add_history(state, "Account", "Employee Signed In", f"Signed in as {emp_id} ({email}).", "Authenticated")
    db.save_full_state(state)
    return jsonify({"ok": True, "user": state["user"]})


@app.route("/api/auth/register", methods=["POST"])
def api_register():
    data = request.get_json(silent=True) or {}
    full_name = V.clean_text(data.get("full_name"))
    emp_id = V.clean_text(data.get("employeeId")).upper()
    email = V.clean_text(data.get("emp_email")).lower()
    phone_no = V.clean_text(data.get("phone_no"))
    department = V.clean_text(data.get("department") or "Engineering")
    password = str(data.get("password") or "")

    if not V.is_meaningful_text(full_name, 2):
        return jsonify({"error": "Full name must be at least 2 characters."}), 400
    if not V.is_valid_emp_id(emp_id):
        return jsonify({"error": "Invalid Employee ID."}), 400
    if not V.is_valid_email(email):
        return jsonify({"error": "Invalid corporate email."}), 400
    if not V.is_valid_phone(phone_no):
        return jsonify({"error": "Invalid 10-15 digit phone number."}), 400
    if not V.is_strong_password(password):
        return jsonify({"error": "Password must be 8-64 chars with a letter and a number."}), 400

    state = db.get_full_state()
    state["user"].update(
        {
            "employeeId": emp_id,
            "full_name": full_name,
            "emp_email": email,
            "phone_no": phone_no,
            "department": department,
            "signed_in": True,
        }
    )
    state.setdefault("registered_users", []).append(
        {
            "employeeId": emp_id,
            "full_name": full_name,
            "emp_email": email,
            "phone_no": phone_no,
            "department": department,
            "password_hash": generate_password_hash(password),
        }
    )
    _add_history(state, "Account", "Employee Account Registered", f"Registered {full_name} ({emp_id}).", "Verified")
    db.save_full_state(state)
    return jsonify({"ok": True, "user": state["user"]}), 201


@app.route("/api/auth/forgot-password", methods=["POST"])
def api_forgot_password():
    data = request.get_json(silent=True) or {}
    email = V.clean_text(data.get("email")).lower()
    new_pwd = str(data.get("newPassword") or "")

    if not V.is_valid_email(email):
        return jsonify({"error": "Invalid corporate email address."}), 400
    if not V.is_strong_password(new_pwd):
        return jsonify({"error": "Password must be 8-64 chars with a letter and a number."}), 400

    state = db.get_full_state()
    if state["user"].get("emp_email", "").lower() == email:
        state["user"]["password_updated_at"] = datetime.now().isoformat()
    for u in state.get("registered_users", []):
        if str(u.get("emp_email", "")).lower() == email:
            u["password_hash"] = generate_password_hash(new_pwd)
    _add_history(state, "Account", "Password Reset Completed", f"Password reset for {email}.", "Updated")
    db.save_full_state(state)
    return jsonify({"ok": True, "email": email})


# === Vehicles (Max 2 Cars + 2 Two-Wheelers) ===
@app.route("/api/vehicles", methods=["POST"])
def api_add_vehicle():
    data = request.get_json(silent=True) or {}
    v_type = V.clean_text(data.get("vehicle_type"))
    v_model = V.clean_text(data.get("vehicle_model")).upper()
    plate = V.clean_text(data.get("registration_number")).upper()
    rc_number = V.clean_text(data.get("rc_number")).upper()
    license_no = V.clean_text(data.get("driving_license")).upper()
    seats = int(data.get("seating_capacity") or 0)

    if v_type not in ("Two-Wheeler", "Four-Wheeler"):
        return jsonify({"error": "Vehicle type must be Two-Wheeler or Four-Wheeler."}), 400
    if not V.is_meaningful_text(v_model, 2):
        return jsonify({"error": "Enter a valid vehicle make and model."}), 400
    if not V.is_valid_plate(plate):
        return jsonify({"error": "Enter a valid Indian or BH-series registration plate."}), 400
    if not V.is_meaningful_text(rc_number, 3):
        return jsonify({"error": "RC Number / PUC Status is mandatory."}), 400
    if not V.is_valid_license(license_no):
        return jsonify({"error": "Valid driving license number (8-20 chars) is mandatory."}), 400

    max_seats = V.seat_limit_for_type(v_type)
    if seats < 1 or seats > max_seats:
        return jsonify({"error": f"Seating capacity must be between 1 and {max_seats}."}), 400

    state = db.get_full_state()
    same_type_count = sum(1 for v in state.get("vehicles", []) if v.get("vehicle_type") == v_type)
    if same_type_count >= 2:
        return jsonify({"error": f"Maximum limit reached: up to 2 {v_type}s allowed."}), 400

    compact_plate = plate.replace(" ", "").replace("-", "")
    if any(
        str(v.get("registration_number", "")).replace(" ", "").replace("-", "").upper() == compact_plate
        for v in state.get("vehicles", [])
    ):
        return jsonify({"error": f"Registration plate {plate} already exists."}), 409

    vehicle = {
        "id": f"V-{int(datetime.now().timestamp() * 1000)}",
        "vehicle_type": v_type,
        "vehicle_model": v_model,
        "registration_number": plate,
        "seating_capacity": seats,
        "rc_number": rc_number,
        "driving_license": license_no,
    }
    state.setdefault("vehicles", []).append(vehicle)
    state["user"]["driver_verified"] = True
    _add_history(state, "Account", "Vehicle Registered", f"Registered {v_type} — {v_model} ({plate}).", "Active")
    db.save_full_state(state)
    return jsonify({"ok": True, "vehicle": vehicle}), 201


# === Rewards & Claim ID Verification ===
@app.route("/api/rewards/redeem", methods=["POST"])
def api_redeem_reward():
    data = request.get_json(silent=True) or {}
    title = V.clean_text(data.get("title"))
    cost = int(data.get("cost") or 0)
    if not title or cost <= 0:
        return jsonify({"error": "Invalid reward item."}), 400

    state = db.get_full_state()
    balance = int(state["user"].get("total_points_balance", 0))
    if balance < cost:
        return jsonify({"error": "Insufficient Eco Points balance."}), 400

    year = datetime.now().year
    suffix = "".join(random.choices(string.ascii_uppercase + string.digits, k=6))
    claim_id = f"CLM-{year}-{suffix}"
    voucher = "SY-" + "".join(random.choices(string.ascii_uppercase + string.digits, k=6))

    redemption = {
        "id": f"RED-{int(datetime.now().timestamp() * 1000)}",
        "claimId": claim_id,
        "title": title,
        "cost": cost,
        "code": voucher,
        "employeeId": state["user"].get("employeeId", "EMP-1024"),
        "status": "Claimed",
        "redeemedAt": datetime.now().isoformat(),
    }
    state["user"]["total_points_balance"] = balance - cost
    state.setdefault("redemptions", []).insert(0, redemption)
    _add_history(
        state,
        "Rewards",
        f"Reward Claimed: {title}",
        f"Claim ID: {claim_id} • Voucher: {voucher} • {cost} pts.",
        "Claimed",
    )
    db.save_full_state(state)
    return jsonify({"ok": True, "redemption": redemption, "balance": state["user"]["total_points_balance"]}), 201


@app.route("/api/rewards/verify/<claim_id>", methods=["GET"])
def api_verify_claim(claim_id: str):
    target = V.clean_text(claim_id).upper()
    state = db.get_full_state()
    match = next(
        (r for r in state.get("redemptions", []) if str(r.get("claimId", r.get("id", ""))).upper() == target),
        None,
    )
    if not match:
        return jsonify({"verified": False, "error": f"Claim ID {target} not found."}), 404
    return jsonify({"verified": True, "claim": match})


if __name__ == "__main__":
    port = int(os.getenv("FLASK_PORT", "5000"))
    app.run(host="127.0.0.1", port=port, debug=True)
