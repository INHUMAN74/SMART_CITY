import time
from datetime import datetime, timezone
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# In-memory state
state = {
    "status": "NOT_PRESENT",  # AVAILABLE, BUSY, NOT_PRESENT
    "last_change_time": time.time(),
    "last_seen_time": time.time(),
    "history": []
}

def get_iso_time(timestamp):
    return datetime.fromtimestamp(timestamp, tz=timezone.utc).isoformat()

@app.route('/status', methods=['POST'])
def update_status():
    global state
    data = request.json
    if not data or 'status' not in data:
        return jsonify({"error": "Bad Request"}), 400
    
    new_status = data['status']
    current_time = time.time()
    
    state["last_seen_time"] = current_time
    
    if new_status != state["status"]:
        # Record to history
        state["history"].insert(0, {
            "status": state["status"],
            "timestamp": get_iso_time(state["last_change_time"]),
            "duration_seconds": current_time - state["last_change_time"]
        })
        # Keep only last 20
        state["history"] = state["history"][:20]
        
        state["status"] = new_status
        state["last_change_time"] = current_time
        
    return jsonify({"ok": True})

@app.route('/status', methods=['GET'])
def get_status():
    current_time = time.time()
    return jsonify({
        "status": state["status"],
        "since": get_iso_time(state["last_change_time"]),
        "duration_seconds": current_time - state["last_change_time"],
        "last_seen": get_iso_time(state["last_seen_time"]),
        "history": state["history"]
    })

if __name__ == '__main__':
    # Run on host 0.0.0.0, port 5000 structure
    print("Starting Teacher Availability System... (ESP32 IP: 172.20.137.241  )")
    app.run(host="0.0.0.0", port=5000, debug=True)
