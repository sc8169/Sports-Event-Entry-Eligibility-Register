
import os
import uuid
from datetime import timedelta

import razorpay
from flask import Flask, request, jsonify, session
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash
from dotenv import load_dotenv

from database import users, mongo_client

load_dotenv()

app = Flask(__name__)

# Flask configuration
app.config["SECRET_KEY"] = os.getenv(
    "SECRET_KEY",
    "sports-event-register-secret-key-change-this"
)

app.config["SESSION_COOKIE_HTTPONLY"] = True
app.config["SESSION_COOKIE_SAMESITE"] = "Lax"
app.config["SESSION_COOKIE_SECURE"] = False
app.config["PERMANENT_SESSION_LIFETIME"] = timedelta(days=1)

# CORS configuration
CORS(
    app,
    supports_credentials=True,
    resources={
        r"/api/*": {
            "origins": [
                 "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3001",
        "http://localhost:3003",
        "http://127.0.0.1:3003"
            ],
            "methods": ["GET", "POST", "OPTIONS"],
            "allow_headers": ["Content-Type", "Authorization"]
        }
    }
)

# MongoDB collections
payment_orders = users.database["payment_orders"]

# Razorpay configuration
RAZORPAY_KEY_ID = os.getenv("RAZORPAY_KEY_ID")
RAZORPAY_KEY_SECRET = os.getenv("RAZORPAY_KEY_SECRET")

razorpay_client = None

if RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET:
    razorpay_client = razorpay.Client(
        auth=(RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET)
    )

# Registration fees
REGISTRATION_FEES = {
    "KLE Technological University": {
        "school": 500,
        "college": 800
    },
    "Gogte Institute of Technology": {
        "school": 600,
        "college": 900
    }
}


# HOME / API STATUS
@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "Sports Event Entry Eligibility Register API is running"
    })


# MONGODB HEALTH CHECK
@app.route("/api/health", methods=["GET"])
def health():
    try:
        mongo_client.admin.command("ping")

        return jsonify({
            "status": "success",
            "database": "MongoDB Connected Successfully",
            "razorpay_configured": razorpay_client is not None
        }), 200

    except Exception:
        app.logger.exception("MongoDB connection failed")

        return jsonify({
            "status": "error",
            "message": "MongoDB connection failed"
        }), 503


# CREATE STUDENT ACCOUNT
@app.route("/api/register", methods=["POST"])
def register():
    data = request.get_json(silent=True) or {}

    name = str(data.get("name", "")).strip()
    email = str(data.get("email", "")).strip().lower()
    password = str(data.get("password", ""))

    if not name or not email or not password:
        return jsonify({
            "message": "All fields are required"
        }), 400

    if len(password) < 8:
        return jsonify({
            "message": "Password must contain at least 8 characters"
        }), 400

    if users.find_one({"email": email}):
        return jsonify({
            "message": "Email already registered"
        }), 409

    hashed_password = generate_password_hash(password)

    users.insert_one({
        "name": name,
        "email": email,
        "password": hashed_password,
        "role": "Student"
    })

    return jsonify({
        "message": "Account created successfully"
    }), 201


# STUDENT LOGIN
@app.route("/api/login", methods=["POST"])
def login():
    data = request.get_json(silent=True) or {}

    email = str(data.get("email", "")).strip().lower()
    password = str(data.get("password", ""))

    if not email or not password:
        return jsonify({
            "message": "Email and password are required"
        }), 400

    user = users.find_one({"email": email})

    if not user or not check_password_hash(
        user.get("password", ""),
        password
    ):
        return jsonify({
            "message": "Invalid email or password"
        }), 401

    session.clear()

    session["user_id"] = str(user["_id"])
    session["name"] = user["name"]
    session["email"] = user["email"]
    session["role"] = user.get("role", "Student")
    session.permanent = True

    return jsonify({
        "message": "Login successful",
        "user": {
            "name": user["name"],
            "email": user["email"],
            "role": user.get("role", "Student")
        }
    }), 200


# CHECK LOGGED-IN STUDENT
@app.route("/api/me", methods=["GET"])
def me():
    if not session.get("user_id"):
        return jsonify({
            "message": "Not logged in"
        }), 401

    return jsonify({
        "user": {
            "name": session.get("name"),
            "email": session.get("email"),
            "role": session.get("role", "Student")
        }
    }), 200


# STUDENT LOGOUT
@app.route("/api/logout", methods=["POST"])
def logout():
    session.clear()

    return jsonify({
        "message": "Logout successful"
    }), 200


# CREATE RAZORPAY PAYMENT ORDER
@app.route("/api/payment/create-order", methods=["POST"])
def create_payment_order():

    if razorpay_client is None:
        return jsonify({
            "message": "Razorpay keys are not configured. Check backend .env file."
        }), 503

    data = request.get_json(silent=True) or {}

    college = str(data.get("college", "")).strip()
    event_type = str(data.get("eventType", "")).strip().lower()

    if college not in REGISTRATION_FEES:
        return jsonify({
            "message": "Invalid college selected"
        }), 400

    if event_type not in ["school", "college"]:
        return jsonify({
            "message": "Invalid event category"
        }), 400

    fee = REGISTRATION_FEES[college][event_type]
    amount_in_paise = fee * 100

    receipt_id = "sports_" + uuid.uuid4().hex[:20]

    try:
        order = razorpay_client.order.create({
            "amount": amount_in_paise,
            "currency": "INR",
            "receipt": receipt_id,
            "notes": {
                "college": college,
                "event_type": event_type
            }
        })

        payment_orders.insert_one({
            "order_id": order["id"],
            "college": college,
            "event_type": event_type,
            "amount": amount_in_paise,
            "currency": "INR",
            "status": "created"
        })

        return jsonify({
            "message": "Payment order created successfully",
            "key_id": RAZORPAY_KEY_ID,
            "order_id": order["id"],
            "amount": amount_in_paise,
            "currency": "INR",
            "fee": fee
        }), 201

    except Exception:
        app.logger.exception("Razorpay order creation failed")

        return jsonify({
            "message": "Unable to create payment order. Check Razorpay configuration."
        }), 500


# VERIFY RAZORPAY PAYMENT
@app.route("/api/payment/verify", methods=["POST"])
def verify_payment():

    if razorpay_client is None:
        return jsonify({
            "message": "Razorpay is not configured"
        }), 503

    data = request.get_json(silent=True) or {}

    order_id = str(data.get("razorpay_order_id", "")).strip()
    payment_id = str(data.get("razorpay_payment_id", "")).strip()
    signature = str(data.get("razorpay_signature", "")).strip()

    if not order_id or not payment_id or not signature:
        return jsonify({
            "message": "Payment verification details are missing"
        }), 400

    saved_order = payment_orders.find_one({
        "order_id": order_id
    })

    if not saved_order:
        return jsonify({
            "message": "Payment order not found"
        }), 404

    if saved_order.get("status") == "paid":
        return jsonify({
            "message": "Payment already verified",
            "status": "success",
            "payment_id": saved_order.get("payment_id"),
            "order_id": order_id,
            "fee": saved_order["amount"] // 100
        }), 200

    try:
        razorpay_client.utility.verify_payment_signature({
            "razorpay_order_id": order_id,
            "razorpay_payment_id": payment_id,
            "razorpay_signature": signature
        })

        payment = razorpay_client.payment.fetch(payment_id)

        if payment.get("order_id") != order_id:
            return jsonify({
                "message": "Payment order does not match"
            }), 400

        if int(payment.get("amount", 0)) != saved_order["amount"]:
            return jsonify({
                "message": "Payment amount does not match"
            }), 400

        if payment.get("status") != "captured":
            return jsonify({
                "message": "Payment is not captured yet",
                "payment_status": payment.get("status")
            }), 409

        payment_orders.update_one(
            {"order_id": order_id},
            {
                "$set": {
                    "payment_id": payment_id,
                    "status": "paid",
                    "payment_method": payment.get("method", ""),
                    "verified": True
                }
            }
        )

        return jsonify({
            "message": "Payment successful and verified",
            "status": "success",
            "payment_id": payment_id,
            "order_id": order_id,
            "fee": saved_order["amount"] // 100
        }), 200

    except Exception:
        app.logger.exception("Razorpay payment verification failed")

        return jsonify({
            "message": "Payment verification failed"
        }), 400


# RUN FLASK SERVER
if __name__ == "__main__":
    print("------------------------------------")
    print("SPORTS EVENT REGISTER BACKEND")
    print("------------------------------------")

    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )
