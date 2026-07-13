import pandas as pd
from sklearn.ensemble import RandomForestClassifier
import joblib

# Load dataset
data = pd.read_csv("data.csv")

# Features
X = data[["gpu_temp", "cpu_usage", "power"]]

# Target
y = data["health"]

# Train Random Forest model
model = RandomForestClassifier(
    n_estimators=100,
    random_state=42
)

model.fit(X, y)

# Save model
joblib.dump(model, "model.pkl")

print("✅ AI Model Trained Successfully!")
print("✅ model.pkl created.")