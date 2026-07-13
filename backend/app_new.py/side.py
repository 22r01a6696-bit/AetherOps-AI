from flask import Flask, jsonify, request
from flask_cors import CORS
import random
import joblib
from datetime import datetime

app = Flask(__name__)
CORS(app)

model = joblib.load("model.pkl")

# ==========================================
# GLOBAL DATA
# ==========================================

gpus = []
event_history = []
migration_count = 0
prevented_failures = 0


def update_status(gpu):

    if gpu["temp"] >= 90:
        gpu["status"] = "Critical"

    elif gpu["temp"] >= 80:
        gpu["status"] = "Warning"

    else:
        gpu["status"] = "Healthy"


def add_event(gpu, action):

    event_history.insert(0, {

        "time": datetime.now().strftime("%I:%M:%S %p"),

        "gpu": gpu["id"],

        "temperature": f'{gpu["temp"]}°C',

        "status": gpu["status"],

        "action": action

    })

    if len(event_history) > 20:
        event_history.pop()


# ==========================================
# CREATE 20 GPUS
# ==========================================

for i in range(1, 21):

    gpu = {

        "id": f"GPU-{i:02d}",

        "temp": random.randint(55, 90),

        "cpu": random.randint(35, 95),

        "power": random.randint(220, 430),

        "status": "Healthy"

    }

    update_status(gpu)

    gpus.append(gpu)


@app.route("/")
def home():
    return "AetherOps AI Backend Running 🚀"
# ==========================================
# LIVE STATUS API
# ==========================================

@app.route("/api/status")
def status():

    global gpus

    hottest_gpu = None
    max_temp = -1

    for gpu in gpus:

        # -----------------------------
        # AI Temperature Simulation
        # -----------------------------

        if gpu["status"] == "Healthy":
            gpu["temp"] += random.randint(-1, 2)

        elif gpu["status"] == "Warning":
            gpu["temp"] += random.randint(-2, 2)

        else:
            gpu["temp"] += random.randint(-3, 1)

        gpu["cpu"] += random.randint(-3, 3)
        gpu["power"] += random.randint(-8, 8)

        gpu["temp"] = max(55, min(95, gpu["temp"]))
        gpu["cpu"] = max(25, min(100, gpu["cpu"]))
        gpu["power"] = max(220, min(430, gpu["power"]))

        old_status = gpu["status"]

        update_status(gpu)

        if old_status != gpu["status"]:

            add_event(
                gpu,
                f"Status changed from {old_status} to {gpu['status']}"
            )

        if gpu["temp"] > max_temp:

            max_temp = gpu["temp"]
            hottest_gpu = gpu

    prediction = model.predict([[
        hottest_gpu["temp"],
        hottest_gpu["cpu"],
        hottest_gpu["power"]
    ]])[0]

    if prediction == 0:

        result = "Healthy"
        confidence = "97%"

    else:

        result = "Failure Expected"
        confidence = "99%"

    probability = min(99, hottest_gpu["temp"] + 5)

    if probability >= 95:
        estimated_failure = "1 Hour"

    elif probability >= 90:
        estimated_failure = "2 Hours"

    elif probability >= 80:
        estimated_failure = "6 Hours"

    else:
        estimated_failure = "No Risk"

    return jsonify({

        "gpus": gpus,

        "hottest_gpu": hottest_gpu["id"],

        "gpu_temp": hottest_gpu["temp"],

        "cpu_usage": hottest_gpu["cpu"],

        "power": hottest_gpu["power"],

        "prediction": result,

        "confidence": confidence,

        "failure_probability": probability,

        "estimated_failure": estimated_failure

    })
# ==========================================
# APPLY AI RECOMMENDATION
# ==========================================

@app.route("/api/apply-recommendation", methods=["POST"])
def apply_recommendation():

    global gpus
    global migration_count
    global prevented_failures

    hottest_gpu = max(gpus, key=lambda x: x["temp"])

    source_gpu = hottest_gpu["id"]

    # -----------------------------
    # Find coolest healthy GPU
    # -----------------------------
    target_gpu = min(
        [g for g in gpus if g["id"] != source_gpu],
        key=lambda x: x["temp"]
    )

    # -----------------------------
    # Simulate workload migration
    # -----------------------------

    hottest_gpu["temp"] = max(60, hottest_gpu["temp"] - 22)
    hottest_gpu["cpu"] = max(30, hottest_gpu["cpu"] - 35)
    hottest_gpu["power"] = max(220, hottest_gpu["power"] - 70)

    update_status(hottest_gpu)

    target_gpu["temp"] = min(85, target_gpu["temp"] + 8)
    target_gpu["cpu"] = min(95, target_gpu["cpu"] + 15)
    target_gpu["power"] = min(430, target_gpu["power"] + 25)

    update_status(target_gpu)

    migration_count += 1
    prevented_failures += 1

    add_event(
        hottest_gpu,
        f"AI migrated workload to {target_gpu['id']}"
    )

    add_event(
        target_gpu,
        f"Received workload from {source_gpu}"
    )

    return jsonify({

        "success": True,

        "source": source_gpu,

        "target": target_gpu["id"],

        "message": f"AI successfully migrated workload from {source_gpu} to {target_gpu['id']}.",

        "temperature_after": hottest_gpu["temp"],

        "cpu_after": hottest_gpu["cpu"],

        "power_after": hottest_gpu["power"]

    })