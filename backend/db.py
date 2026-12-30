import json
import os
import re
import sqlite3
from datetime import datetime, timedelta
from pathlib import Path
from dotenv import load_dotenv
from werkzeug.security import generate_password_hash

BASE_DIR = Path(__file__).resolve().parent
load_dotenv(BASE_DIR / ".env")


def _add_days_iso(days: int) -> str:
    return (datetime.now() + timedelta(days=days)).strftime("%Y-%m-%d")


def default_seed_state() -> dict:
    tomorrow = _add_days_iso(1)
    day_after = _add_days_iso(2)
    today = _add_days_iso(0)

    return {
        "user": {
            "employeeId": "EMP-1024",
            "full_name": "Nisha Pandey",
            "emp_email": "nisha.pandey@company.com",
            "phone_no": "+91 9876543210",
            "department": "Engineering",
            "emp_role": "Employee",
            "active_role": "Commuter",
            "driver_verified": False,
            "is_verified": True,
            "total_points_balance": 120,
            "member_since": "Oct 2026",
            "signed_in": True,
        },
        "registered_users": [
            {
                "employeeId": "EMP-1024",
                "full_name": "Nisha Pandey",
                "emp_email": "nisha.pandey@company.com",
                "phone_no": "+91 9876543210",
                "department": "Engineering",
                "password_hash": generate_password_hash("SahYatra123"),
            }
        ],
        "vehicles": [
            {
                "id": "V-1",
                "vehicle_type": "Four-Wheeler",
                "vehicle_model": "Honda City ZX",
                "registration_number": "MH12AB1234",
                "seating_capacity": 3,
                "rc_number": "RC Verified / PUC Valid",
                "driving_license": "MH12-20210045123",
            }
        ],
        "routes": [
            {
                "id": "RT-1",
                "service_zone": "Pune West (Kothrud / Baner / Hinjewadi)",
                "start_location": "Kothrud, Paud Road",
                "start_lat": "18.5074",
                "start_lng": "73.8077",
                "destination_location": "Hinjewadi Phase 2 Campus",
                "preferred_time": "09:00",
                "is_visible": False,
                "days": ["Mon", "Tue", "Wed", "Thu", "Fri"],
                "primary": True,
            }
        ],
        "rides": [
            {
                "id": "R-101",
                "driverId": "EMP-2041",
                "driverName": "Vaibhav Patil",
                "vehicleType": "Four-Wheeler",
                "vehicleModel": "Honda City ZX",
                "plate": "MH12AB1234",
                "startLocation": "Kothrud",
                "pickupPoints": "Paud Phata, Chandni Chowk, Wakad",
                "destination": "Hinjewadi Phase 2",
                "departureDate": tomorrow,
                "departureTime": "09:00",
                "availableSeats": 3,
                "maxSeats": 3,
                "status": "Scheduled",
                "isMine": False,
            },
            {
                "id": "R-102",
                "driverId": "EMP-1872",
                "driverName": "Sneha Kulkarni",
                "vehicleType": "Two-Wheeler",
                "vehicleModel": "Honda Activa 6G",
                "plate": "MH14XY4521",
                "startLocation": "Karve Nagar",
                "pickupPoints": "Vanaz Corner, Bavdhan",
                "destination": "Hinjewadi Phase 1",
                "departureDate": tomorrow,
                "departureTime": "09:15",
                "availableSeats": 1,
                "maxSeats": 1,
                "status": "Scheduled",
                "isMine": False,
            },
            {
                "id": "R-103",
                "driverId": "EMP-1590",
                "driverName": "Rohan Deshmukh",
                "vehicleType": "Four-Wheeler",
                "vehicleModel": "Maruti Baleno",
                "plate": "MH12PQ8890",
                "startLocation": "Baner Road",
                "pickupPoints": "Chandni Chowk, Pashan Exit",
                "destination": "Hinjewadi Phase 2",
                "departureDate": day_after,
                "departureTime": "09:30",
                "availableSeats": 2,
                "maxSeats": 3,
                "status": "Scheduled",
                "isMine": False,
            },
            {
                "id": "R-104",
                "driverId": "EMP-2311",
                "driverName": "Aarti Joshi",
                "vehicleType": "Two-Wheeler",
                "vehicleModel": "TVS Jupiter",
                "plate": "MH12JK7744",
                "startLocation": "Balewadi High Street",
                "pickupPoints": "Balewadi Phata, Wakad Flyover",
                "destination": "Hinjewadi Phase 3",
                "departureDate": tomorrow,
                "departureTime": "08:45",
                "availableSeats": 1,
                "maxSeats": 1,
                "status": "Scheduled",
                "isMine": False,
            },
            {
                "id": "R-105",
                "driverId": "EMP-2418",
                "driverName": "Siddharth Nair",
                "vehicleType": "Four-Wheeler",
                "vehicleModel": "Tata Nexon",
                "plate": "MH14EF3091",
                "startLocation": "Aundh",
                "pickupPoints": "Aundh Ravet Road, University Circle",
                "destination": "Magarpatta Cybercity",
                "departureDate": day_after,
                "departureTime": "10:00",
                "availableSeats": 3,
                "maxSeats": 4,
                "status": "Scheduled",
                "isMine": False,
            },
            {
                "id": "R-201",
                "driverId": "EMP-1024",
                "driverName": "Nisha Pandey",
                "vehicleType": "Four-Wheeler",
                "vehicleModel": "Honda City ZX",
                "plate": "MH12AB1234",
                "startLocation": "Kothrud, Paud Road",
                "pickupPoints": "Vanaz Corner, Chandni Chowk, Wakad",
                "destination": "Hinjewadi Phase 2 Campus",
                "departureDate": tomorrow,
                "departureTime": "09:00",
                "availableSeats": 3,
                "maxSeats": 3,
                "status": "Scheduled",
                "isMine": True,
            },
        ],
        "requests": [
            {
                "id": "REQ-501",
                "rideId": "R-101",
                "commuterId": "EMP-1024",
                "commuterName": "Nisha Pandey",
                "driverName": "Vaibhav Patil",
                "vehicleType": "Four-Wheeler",
                "vehicleModel": "Honda City ZX",
                "startLocation": "Kothrud",
                "pickupPoint": "Paud Phata (Kothrud Stand)",
                "destination": "Hinjewadi Phase 2",
                "departureDate": tomorrow,
                "departureTime": "09:00",
                "driverConfirmed": True,
                "commuterConfirmed": False,
                "status": "Accepted",
                "isMineAsCommuter": True,
                "isIncomingForMe": False,
            },
            {
                "id": "REQ-502",
                "rideId": "R-102",
                "commuterId": "EMP-1024",
                "commuterName": "Nisha Pandey",
                "driverName": "Sneha Kulkarni",
                "vehicleType": "Two-Wheeler",
                "vehicleModel": "Honda Activa 6G",
                "startLocation": "Karve Nagar",
                "pickupPoint": "Vanaz Corner",
                "destination": "Hinjewadi Phase 1",
                "departureDate": today,
                "departureTime": "09:15",
                "driverConfirmed": True,
                "commuterConfirmed": True,
                "status": "Completed",
                "isMineAsCommuter": True,
                "isIncomingForMe": False,
            },
            {
                "id": "REQ-601",
                "rideId": "R-201",
                "commuterId": "EMP-1409",
                "commuterName": "Ananya Sharma",
                "driverName": "Nisha Pandey",
                "vehicleType": "Four-Wheeler",
                "vehicleModel": "Honda City ZX",
                "startLocation": "Kothrud, Paud Road",
                "pickupPoint": "Chandni Chowk",
                "destination": "Hinjewadi Phase 2 Campus",
                "departureDate": tomorrow,
                "departureTime": "09:00",
                "driverConfirmed": False,
                "commuterConfirmed": False,
                "status": "Pending",
                "isMineAsCommuter": False,
                "isIncomingForMe": True,
            },
            {
                "id": "REQ-602",
                "rideId": "R-201",
                "commuterId": "EMP-1633",
                "commuterName": "Karan Mehta",
                "driverName": "Nisha Pandey",
                "vehicleType": "Four-Wheeler",
                "vehicleModel": "Honda City ZX",
                "startLocation": "Kothrud, Paud Road",
                "pickupPoint": "Wakad Bridge",
                "destination": "Hinjewadi Phase 2 Campus",
                "departureDate": tomorrow,
                "departureTime": "09:00",
                "driverConfirmed": False,
                "commuterConfirmed": False,
                "status": "Pending",
                "isMineAsCommuter": False,
                "isIncomingForMe": True,
            },
        ],
        "feedback": [
            {
                "id": "FB-1",
                "requestId": "REQ-502",
                "tripLabel": "Karve Nagar -> Hinjewadi Phase 1 (Sneha Kulkarni)",
                "rating": 5,
                "comments": "Punctual pickup at Vanaz Corner and smooth ride.",
                "createdAt": datetime.now().isoformat(),
            }
        ],
        "redemptions": [],
        "history": [
            {
                "id": "HIS-1",
                "timestamp": datetime.now().isoformat(),
                "category": "Booking",
                "action": "Ride Request Accepted by Driver",
                "details": "Vaibhav Patil accepted your seat request at Paud Phata (Kothrud Stand).",
                "status": "Accepted",
            },
            {
                "id": "HIS-2",
                "timestamp": (datetime.now() - timedelta(hours=1)).isoformat(),
                "category": "Scheduling",
                "action": "Hosted Ride Published",
                "details": "Published Kothrud, Paud Road -> Hinjewadi Phase 2 Campus (3 seats, Four-Wheeler).",
                "status": "Scheduled",
            },
            {
                "id": "HIS-3",
                "timestamp": (datetime.now() - timedelta(hours=2)).isoformat(),
                "category": "Route",
                "action": "Primary Route Saved",
                "details": "Configured Kothrud, Paud Road -> Hinjewadi Phase 2 Campus (Mon–Fri, 09:00).",
                "status": "Active",
            },
        ],
    }


def _get_sqlite_conn():
    db_path = BASE_DIR / os.getenv("SQLITE_PATH", "sahyatra.db")
    conn = sqlite3.connect(str(db_path))
    conn.row_factory = sqlite3.Row
    return conn


def _get_mysql_config() -> dict:
    db_name = os.getenv("MYSQL_DATABASE", "sahyatra").strip() or "sahyatra"
    if not re.fullmatch(r"[A-Za-z0-9_]+", db_name):
        raise ValueError(f"Invalid MySQL database name: {db_name!r}")
    return {
        "host": os.getenv("MYSQL_HOST", "127.0.0.1"),
        "port": int(os.getenv("MYSQL_PORT", "3306")),
        "user": os.getenv("MYSQL_USER", "root"),
        "password": os.getenv("MYSQL_PASSWORD", ""),
        "database": db_name,
        "charset": "utf8mb4",
    }


def _get_mysql_conn(select_db: bool = True, autocommit: bool = False):
    import pymysql

    cfg = _get_mysql_config()
    kwargs = {
        "host": cfg["host"],
        "port": cfg["port"],
        "user": cfg["user"],
        "password": cfg["password"],
        "charset": cfg["charset"],
        "autocommit": autocommit,
    }
    if select_db:
        kwargs["database"] = cfg["database"]
    return pymysql.connect(**kwargs)


def init_db():
    engine = os.getenv("DB_ENGINE", "sqlite").lower()
    if engine == "mysql":
        try:
            cfg = _get_mysql_config()
            conn = _get_mysql_conn(select_db=False, autocommit=True)
            with conn.cursor() as cur:
                cur.execute(
                    f"CREATE DATABASE IF NOT EXISTS `{cfg['database']}` "
                    "CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci"
                )
                cur.execute(f"USE `{cfg['database']}`")
                cur.execute(
                    """
                    CREATE TABLE IF NOT EXISTS app_state_store (
                      id VARCHAR(32) PRIMARY KEY,
                      payload LONGTEXT NOT NULL,
                      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
                    ) ENGINE=InnoDB
                    """
                )
                cur.execute("SELECT payload FROM app_state_store WHERE id='primary'")
                if not cur.fetchone():
                    cur.execute(
                        "INSERT INTO app_state_store (id, payload) VALUES ('primary', %s)",
                        (json.dumps(default_seed_state()),),
                    )
            conn.close()
            return
        except Exception as exc:
            # Fallback to SQLite if MySQL server is unreachable
            print(f"[DB WARNING] MySQL connection failed ({exc}); falling back to SQLite.", flush=True)
            os.environ["DB_ENGINE"] = "sqlite"

    conn = _get_sqlite_conn()
    with conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS app_state_store (
              id TEXT PRIMARY KEY,
              payload TEXT NOT NULL,
              updated_at TEXT NOT NULL
            )
            """
        )
        row = conn.execute("SELECT payload FROM app_state_store WHERE id = 'primary'").fetchone()
        if not row:
            conn.execute(
                "INSERT INTO app_state_store (id, payload, updated_at) VALUES (?, ?, ?)",
                ("primary", json.dumps(default_seed_state()), datetime.now().isoformat()),
            )
    conn.close()


def check_db_health() -> dict:
    init_db()
    engine = os.getenv("DB_ENGINE", "sqlite").lower()
    if engine == "mysql":
        cfg = _get_mysql_config()
        try:
            conn = _get_mysql_conn(select_db=True)
            with conn.cursor() as cur:
                cur.execute("SELECT 1")
                cur.fetchone()
            conn.close()
            return {
                "db_connected": True,
                "db_engine": "mysql",
                "database": cfg["database"],
                "error": None,
            }
        except Exception as exc:
            return {
                "db_connected": False,
                "db_engine": "mysql",
                "database": cfg["database"],
                "error": str(exc),
            }

    try:
        conn = _get_sqlite_conn()
        conn.execute("SELECT 1").fetchone()
        conn.close()
        return {
            "db_connected": True,
            "db_engine": "sqlite",
            "database": os.getenv("SQLITE_PATH", "sahyatra.db"),
            "error": None,
        }
    except Exception as exc:
        return {
            "db_connected": False,
            "db_engine": "sqlite",
            "database": os.getenv("SQLITE_PATH", "sahyatra.db"),
            "error": str(exc),
        }


def get_full_state() -> dict:
    init_db()
    engine = os.getenv("DB_ENGINE", "sqlite").lower()
    if engine == "mysql":
        conn = _get_mysql_conn(select_db=True)
        with conn.cursor() as cur:
            cur.execute("SELECT payload FROM app_state_store WHERE id='primary'")
            row = cur.fetchone()
        conn.close()
        return json.loads(row[0]) if row else default_seed_state()

    conn = _get_sqlite_conn()
    row = conn.execute("SELECT payload FROM app_state_store WHERE id = 'primary'").fetchone()
    conn.close()
    return json.loads(row["payload"]) if row else default_seed_state()


def save_full_state(state: dict) -> dict:
    init_db()
    engine = os.getenv("DB_ENGINE", "sqlite").lower()
    payload = json.dumps(state)
    if engine == "mysql":
        conn = _get_mysql_conn(select_db=True, autocommit=True)
        with conn.cursor() as cur:
            cur.execute(
                "REPLACE INTO app_state_store (id, payload) VALUES ('primary', %s)",
                (payload,),
            )
        conn.close()
        return state

    conn = _get_sqlite_conn()
    with conn:
        conn.execute(
            "INSERT OR REPLACE INTO app_state_store (id, payload, updated_at) VALUES (?, ?, ?)",
            ("primary", payload, datetime.now().isoformat()),
        )
    conn.close()
    return state


def reset_state() -> dict:
    fresh = default_seed_state()
    return save_full_state(fresh)
