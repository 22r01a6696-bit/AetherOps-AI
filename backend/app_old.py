from flask import Flask, jsonify, request
from flask_cors import CORS
import random
import joblib

app = Flask(__name__)
CORS(app)

model = joblib.load("model.pkl")
# ===================================
# GLOBAL GPU STATE
# ===================================

gpus = []

for i in range(1, 21):

    temp = random.randint(55, 95)
    cpu = random.randint(40, 95)
    power = random.randint(220, 430)

    if temp >= 90:
        status = "Critical"
    elif temp >= 80:
        status = "Warning"
    else:
        status = "Healthy"

    gpus.append({
        "id": f"GPU-{i:02d}",
        "temp": temp,
        "cpu": cpu,
        "power": power,
        "status": status
    })


@app.route("/")
def home():
    return "AetherOps AI Backend Running 🚀"


# =========================
# LIVE STATUS API
# =========================
@app.route("/api/status")
def status():
    global gpus

    hottest_gpu = None
    max_temp = -1



    # Randomly create a hotspot
    for gpu in gpus:

    # Randomly create a hotspot
     if random.randint(1, 20) == 1:
        gpu["temp"] = random.randint(88, 95)
    else:
        gpu["temp"] += random.randint(-3, 3)
        

    gpu["cpu"] += random.randint(-5, 5)
    gpu["power"] += random.randint(-10, 10)

    gpu["temp"] = max(55, min(95, gpu["temp"]))
    gpu["cpu"] = max(30, min(100, gpu["cpu"]))
    gpu["power"] = max(220, min(430, gpu["power"]))

    if gpu["temp"] >= 90:
        gpu["status"] = "Critical"
    elif gpu["temp"] >= 80:
        gpu["status"] = "Warning"
    else:
        gpu["status"] = "Healthy"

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
        confidence = "98%"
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
# =========================
# AI COPILOT
# =========================
@app.route("/api/chat", methods=["POST"])
def chat():

    data = request.get_json()
    question = data.get("question", "").lower()

    if "summary" in question:
        answer = """Infrastructure Summary

Healthy GPUs : 122
Warning GPUs : 4
Critical GPUs : 2

Overall Infrastructure Health : Excellent
"""

    elif "gpu" in question:
        answer = """GPU-07 temperature is above safe limit.

Recommendation:
• Move workload immediately
• Check cooling fan
• Schedule maintenance
"""

    elif "temperature" in question:
        answer = """Average Temperature : 79°C

Highest GPU : 91°C
Lowest GPU : 61°C
"""

    elif "power" in question:
        answer = """Current Power Consumption

0.31 kW

AI Recommendation:
Reduce idle GPU usage to save energy.
"""

    elif "recommend" in question:
        answer = """AI Recommendations

• Increase cooling efficiency
• Move workloads from GPU-07
• Schedule preventive maintenance
• Reduce idle GPU usage
"""

    else:
        answer = """Hello 👋

I'm AetherOps AI.

You can ask me about:

• Infrastructure Summary
• GPU Health
• Temperature
• Power Consumption
• AI Recommendations
"""

    return jsonify({
        "answer": answer
    })


# =========================
# AI ROOT CAUSE ANALYSIS
# =========================
# =========================
# AI ROOT CAUSE ANALYSIS
# =========================
@app.route("/api/rootcause")
def rootcause():

    hottest_gpu = max(gpus, key=lambda x: x["temp"])

    if hottest_gpu["temp"] >= 90:
        probability = "98%"
        downtime = "4.2 Hours"

        causes = [
            "Cooling fan RPM dropped",
            f"Temperature exceeded {hottest_gpu['temp']}°C",
            "Voltage fluctuation detected",
            "Memory ECC errors increased"
        ]

        actions = [
            "Move workload to GPU-08",
            "Increase cooling immediately",
            "Replace cooling fan within 12 hours"
        ]

    elif hottest_gpu["temp"] >= 80:
        probability = "93%"
        downtime = "2.0 Hours"

        causes = [
            f"GPU temperature reached {hottest_gpu['temp']}°C",
            "Cooling efficiency reduced",
            "High workload detected"
        ]

        actions = [
            "Increase cooling",
            "Reduce GPU load",
            "Monitor every 5 minutes"
        ]

    else:
        probability = "15%"
        downtime = "0 Hours"

        causes = [
            "No abnormal behaviour detected"
        ]

        actions = [
            "Continue Monitoring"
        ]

    return jsonify({
        "gpu": hottest_gpu["id"],
        "status": hottest_gpu["status"],
        "probability": probability,
        "downtime": downtime,
        "causes": causes,
        "actions": actions
    })

# =========================
# AI EXECUTIVE SUMMARY
# =========================
@app.route("/api/executive")
def executive():

    return jsonify({

        "health": "98%",

        "uptime": "99.98%",

        "power_saved": "18%",

        "cost_saved": "₹2.3 Crore",

        "predicted_failures": 4,

        "prevented_failures": 3,

        "recommendation": "Upgrade Rack-04 GPU Cooling"

    })


# =========================
# APPLY AI RECOMMENDATION
# =========================
@app.route("/api/apply-recommendation", methods=["POST"])
def apply_recommendation():

    global gpus

    hottest_gpu = max(gpus, key=lambda x: x["temp"])

    hottest_gpu["temp"] = 68
    hottest_gpu["cpu"] = 45
    hottest_gpu["power"] = 250
    hottest_gpu["status"] = "Healthy"

    return jsonify({
        "success": True,
        "message": f"AI migrated workload from {hottest_gpu['id']} to GPU-08 successfully."
    })

if __name__ == "__main__":
    app.run(debug=True)