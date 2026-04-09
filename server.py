import os
import time
import jwt
import base64
from datetime import datetime, timezone, timedelta
from functools import wraps
from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_bcrypt import Bcrypt
from pymongo import MongoClient
from bson import ObjectId
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}}) # Allow all for dev
bcrypt = Bcrypt(app)

# Configuration
MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017/")
SECRET_KEY = os.getenv("SECRET_KEY", "edustatus_secret_key_998877")
ALGORITHM = "HS256"

# Database Setup
try:
    client = MongoClient(MONGO_URI, serverSelectionTimeoutMS=5000)
    db = client.edustatus_db
    # Test connection
    client.server_info()
    print("Successfully connected to MongoDB")
except Exception as e:
    print(f"Could not connect to MongoDB: {e}")
    # Fallback or exit? For now, we'll proceed but routes will fail if DB is down.

users_collection = db.users
status_collection = db.status
timetable_collection = db.timetable
messages_collection = db.messages

# --- Utilities ---

def get_iso_time(timestamp):
    return datetime.fromtimestamp(timestamp, tz=timezone.utc).isoformat()

def create_token(user_id, role):
    payload = {
        "user_id": str(user_id),
        "role": role,
        "exp": datetime.utcnow() + timedelta(days=7)
    }
    return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)

def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get('Authorization')
        if not token:
            return jsonify({"error": "Token is missing"}), 401
        
        try:
            if token.startswith("Bearer "):
                token = token.split(" ")[1]
            data = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
            current_user = users_collection.find_one({"_id": ObjectId(data['user_id'])})
            if not current_user:
                raise Exception("User not found")
        except Exception as e:
            return jsonify({"error": "Token is invalid or expired"}), 401
        
        return f(current_user, *args, **kwargs)
    return decorated

# --- Routes ---

@app.route('/signup', methods=['POST'])
def signup():
    data = request.json
    if not data or not all(k in data for k in ('email', 'password', 'name', 'role')):
        return jsonify({"error": "Missing required fields"}), 400
    
    if users_collection.find_one({"email": data['email']}):
        return jsonify({"error": "Email already registered"}), 409
    
    hashed_password = bcrypt.generate_password_hash(data['password']).decode('utf-8')
    
    new_user = {
        "email": data['email'],
        "password": hashed_password,
        "name": data['name'],
        "role": data['role'], # 'teacher' or 'student'
        "created_at": datetime.utcnow()
    }
    
    result = users_collection.insert_one(new_user)
    token = create_token(result.inserted_id, data['role'])
    
    return jsonify({
        "ok": True, 
        "token": token, 
        "role": data['role'], 
        "name": data['name']
    }), 201

@app.route('/login', methods=['POST'])
def login():
    data = request.json
    if not data or not all(k in data for k in ('email', 'password')):
        return jsonify({"error": "Missing email or password"}), 400
    
    user = users_collection.find_one({"email": data['email']})
    if not user or not bcrypt.check_password_hash(user['password'], data['password']):
        return jsonify({"error": "Invalid email or password"}), 401
    
    token = create_token(user['_id'], user['role'])
    
    return jsonify({
        "ok": True, 
        "token": token, 
        "role": user['role'], 
        "name": user['name']
    })

@app.route('/status', methods=['POST'])
@token_required
def update_status(current_user):
    data = request.json
    if not data or 'status' not in data:
        return jsonify({"error": "Bad Request"}), 400
    
    if current_user['role'] != 'teacher':
        return jsonify({"error": "Unauthorized"}), 403

    new_status = data['status']
    current_time = time.time()
    teacher_id = str(current_user['_id'])
    
    # Get current state from DB for this specific teacher
    current_state = status_collection.find_one({"teacher_id": teacher_id})
    if not current_state:
        current_state = {
            "teacher_id": teacher_id,
            "teacher_name": current_user['name'],
            "status": "NOT_PRESENT",
            "last_change_time": current_time,
            "last_seen_time": current_time,
            "history": []
        }
    
    current_state["last_seen_time"] = current_time
    current_state["teacher_name"] = current_user['name'] # Ensure name is synced
    
    if new_status != current_state["status"]:
        # Record to history
        history_entry = {
            "status": current_state["status"],
            "timestamp": get_iso_time(current_state["last_change_time"]),
            "duration_seconds": current_time - current_state["last_change_time"]
        }
        
        # Keep only last 20
        history = [history_entry] + current_state.get("history", [])
        current_state["history"] = history[:20]
        
        current_state["status"] = new_status
        current_state["last_change_time"] = current_time
        
    status_collection.update_one(
        {"teacher_id": teacher_id}, 
        {"$set": current_state}, 
        upsert=True
    )
        
    return jsonify({"ok": True})

@app.route('/status', methods=['GET'])
def get_status():
    current_time = time.time()
    # For now, get the most recently updated teacher status
    state = status_collection.find_one(sort=[("last_seen_time", -1)])
    
    if not state:
        return jsonify({
            "status": "NOT_PRESENT",
            "teacher_name": "Faculty Coordinator",
            "since": get_iso_time(current_time),
            "duration_seconds": 0,
            "last_seen": get_iso_time(current_time),
            "history": []
        })
        
    return jsonify({
        "status": state["status"],
        "teacher_name": state.get("teacher_name", "Academic Staff"),
        "since": get_iso_time(state["last_change_time"]),
        "duration_seconds": current_time - state["last_change_time"],
        "last_seen": get_iso_time(state["last_seen_time"]),
        "history": state.get("history", [])
    })

@app.route('/messages', methods=['POST'])
@token_required
def post_message(current_user):
    if current_user['role'] != 'teacher':
        return jsonify({"error": "Unauthorized"}), 403
    
    data = request.json
    if not data or 'text' not in data:
        return jsonify({"error": "Message text required"}), 400
    
    message = {
        "teacher_id": str(current_user['_id']),
        "teacher_name": current_user['name'],
        "text": data['text'],
        "timestamp": datetime.utcnow()
    }
    
    messages_collection.insert_one(message)
    return jsonify({"ok": True})

@app.route('/messages', methods=['GET'])
def get_messages():
    # Get last 10 messages
    messages = list(messages_collection.find().sort("timestamp", -1).limit(10))
    formatted = []
    for m in messages:
        formatted.append({
            "teacher": m['teacher_name'],
            "text": m['text'],
            "timestamp": m['timestamp'].strftime("%H:%M")
        })
    return jsonify(formatted)

@app.route('/timetable', methods=['POST'])
@token_required
def upload_timetable(current_user):
    if current_user['role'] != 'teacher':
        return jsonify({"error": "Unauthorized. Teachers only."}), 403
    
    data = request.json
    if not data or 'image' not in data:
        return jsonify({"error": "No image data provided"}), 400
    
    # Store image as Base64 in MongoDB
    timetable_collection.update_one(
        {"teacher_id": str(current_user['_id'])},
        {"$set": {
            "image": data['image'],
            "updated_at": datetime.utcnow(),
            "teacher_name": current_user['name']
        }},
        upsert=True
    )
    
    return jsonify({"ok": True, "message": "Timetable uploaded successfully"})

@app.route('/timetable', methods=['GET'])
def get_timetable():
    # In a multi-teacher scenario, we'd filter by teacher_id
    # For now, get the most recently updated one
    timetable = timetable_collection.find_one(sort=[("updated_at", -1)])
    
    if not timetable:
        return jsonify({"error": "No timetable found"}), 404
        
    return jsonify({
        "image": timetable['image'],
        "updated_at": timetable['updated_at'].isoformat(),
        "teacher_name": timetable.get('teacher_name', 'Teacher')
    })

if __name__ == '__main__':
    print("Starting EduStatus Secure Backend...")
    app.run(host="0.0.0.0", port=5000, debug=True)
