import { useEffect, useState } from "react";
import GpuRack from "./GpuRack";
import LiveCharts from "./LiveCharts";
import DataCenterMap from "./DataCenterMap";
import AIPredictor from "./AIPredictor";
import AlertPopup from "./AlertPopup";
import ReportGenerator from "./ReportGenerator";
import NotificationBell from "./NotificationBell";
import ExecutiveSummary from "./ExecutiveSummary";
import EventHistory from "./EventHistory";
import SystemHealth from "./SystemHealth";
import SettingsPanel from "./SettingsPanel";
import AIForecast from "./AIForecast";
import AIRootCause from "./AIRootCause";

function Dashboard({ role }) {

  const [status, setStatus] = useState({
    hottest_gpu: "",
    gpu_temp: 0,
    cpu_usage: 0,
    power: 0,
    prediction: "",
    confidence: "0%",
    failure_probability: 0,
    estimated_failure: "",
    gpus: [],
  });

  const [applying, setApplying] = useState(false);

  const [migrationMessage, setMigrationMessage] = useState("");

  useEffect(() => {

    const fetchData = async () => {

      try {

        const res = await fetch("http://127.0.0.1:5000/api/status");

        const data = await res.json();
        
        console.log("STATUS API =>", data);

        setStatus(data);

      } catch (err) {

        console.log(err);

      }

    };

    fetchData();

    const interval = setInterval(fetchData, 2000);

    return () => clearInterval(interval);

  }, []);

  const applyRecommendation = async () => {

  setApplying(true);

  setMigrationMessage("🚀 AI Migration Started...");

  try {

    const res = await fetch(
      "http://127.0.0.1:5000/api/apply-recommendation",
      {
        method: "POST",
      }
    );

    const data = await res.json();

    setMigrationMessage(data.message);

    // Refresh dashboard data
    const statusRes = await fetch("http://127.0.0.1:5000/api/status");
    const statusData = await statusRes.json();

    setStatus(statusData);

  } catch (err) {

    console.log(err);

    setMigrationMessage("❌ AI Migration Failed.");

  }

  setApplying(false);

};
  return (
    <section id="dashboard" className="bg-slate-900 text-white py-24">

      <AlertPopup
        gpu={status.hottest_gpu}
        gpuTemp={status.gpu_temp}
      />

      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-5xl font-bold text-center text-cyan-400 mb-10">
          AI Infrastructure Dashboard
        </h2>

        {/* Top Cards */}

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-10">

          <div className="bg-green-600 rounded-xl p-4 text-center">
            <p>Status</p>
            <h3 className="text-xl font-bold">{status.prediction}</h3>
          </div>

          <div className="bg-slate-800 rounded-xl p-4 text-center">
            <p>Total GPUs</p>
            <h3 className="text-3xl font-bold">128</h3>
          </div>

          <div className="bg-slate-800 rounded-xl p-4 text-center">
            <p>Healthy</p>
            <h3 className="text-3xl font-bold text-green-400">122</h3>
          </div>

          <div className="bg-slate-800 rounded-xl p-4 text-center">
            <p>Warning</p>
            <h3 className="text-3xl font-bold text-yellow-400">4</h3>
          </div>

          <div className="bg-slate-800 rounded-xl p-4 text-center">
            <p>Critical</p>
            <h3 className="text-3xl font-bold text-red-500">2</h3>
          </div>

          <div className="bg-slate-800 rounded-xl p-4 text-center">
            <p>Power</p>
            <h3 className="text-3xl font-bold text-cyan-400">
              {(status.power / 1000).toFixed(1)} kW
            </h3>
          </div>

          <div className="bg-slate-800 rounded-xl p-4 text-center">
            <p>Avg Temp</p>
            <h3 className="text-3xl font-bold text-orange-400">
              {status.gpu_temp}°C
            </h3>
          </div>

        </div>

        {/* Main Dashboard */}

        <div className="grid lg:grid-cols-3 gap-8">

          <div className="lg:col-span-2 bg-slate-800 rounded-3xl p-8">

            <h3 className="text-3xl font-bold text-cyan-400 mb-8">
              Live GPU Analytics
            </h3>

            <LiveCharts status={status} />

          </div>

          <div className="bg-slate-800 rounded-3xl p-8">

            <h3 className="text-3xl font-bold text-cyan-400 mb-8">
              AI Recommendation
            </h3>

            <div className="space-y-6">

              <div className="bg-slate-700 rounded-xl p-5">
                <p>GPU Temperature</p>
                <h4 className="text-4xl font-bold text-red-400">
                  {status.gpu_temp}°C
                </h4>
              </div>

              <div className="bg-slate-700 rounded-xl p-5">
                <p>CPU Usage</p>
                <h4 className="text-4xl font-bold text-yellow-400">
                  {status.cpu_usage}%
                </h4>
              </div>

              <div className="bg-slate-700 rounded-xl p-5">
                <p>Prediction</p>
                <h4 className="text-2xl font-bold">
                  {status.prediction}
                </h4>
              </div>

              <div className="bg-slate-700 rounded-xl p-5">
                <p>Confidence</p>
                <h4 className="text-4xl font-bold text-green-400">
                  {status.confidence}
                </h4>
              </div>

              <div className="bg-slate-700 rounded-xl p-5">
                <p>Power</p>
                <h4 className="text-4xl font-bold text-cyan-400">
                  {status.power} W
                </h4>
              </div>

            {(role === "Admin" || role === "Engineer") && (
  <>
    <button
      onClick={applyRecommendation}
      disabled={applying}
      className="w-full bg-cyan-500 hover:bg-cyan-600 rounded-xl py-4 text-xl font-bold disabled:bg-gray-500"
    >
      {applying
        ? "Applying AI Recommendation..."
        : "Apply AI Recommendation"}
    </button>

    {migrationMessage && (
      <div className="bg-green-500/10 border border-green-500 rounded-xl p-4 mt-4">

        <h3 className="text-green-400 text-lg font-bold">
          {migrationMessage}
        </h3>

      </div>
    )}
  </>
)}

            </div>

          </div>

        </div>

      </div>

      {/* Notification Center */}
      <NotificationBell />

      {/* GPU Rack */}
      <GpuRack status={status} />

      {/* Data Center */}
      <DataCenterMap />

      {/* System Health */}
      <SystemHealth />

      {/* NEW AI Forecast */}
      <AIForecast />

      {/* AI Prediction */}
      <AIPredictor status={status} />


      {/* AI Root Cause */}
      <AIRootCause />

      {/* Executive Summary */}
      <ExecutiveSummary />

      {/* Event History */}
      <EventHistory status={status} />

      {/* Admin Only */}
      {role === "Admin" && (
        <>
          <ReportGenerator />
          <SettingsPanel />
        </>
      )}

    </section>
  );
}

export default Dashboard;