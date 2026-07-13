import { useEffect, useState } from "react";

function ProgressBar({ value, color }) {
  return (
    <div className="w-full bg-slate-700 rounded-full h-4 mt-2">
      <div
        className={`${color} h-4 rounded-full transition-all duration-700`}
        style={{ width: `${value}%` }}
      ></div>
    </div>
  );
}

function SystemHealth() {
  const [health, setHealth] = useState({
    cpu: 96,
    gpu: 92,
    memory: 68,
    disk: 42,
    cooling: "Excellent",
    network: "Stable",
  });

  useEffect(() => {
    const updateHealth = () => {
      setHealth({
        cpu: Math.floor(Math.random() * 8) + 92,
        gpu: Math.floor(Math.random() * 10) + 88,
        memory: Math.floor(Math.random() * 25) + 55,
        disk: Math.floor(Math.random() * 20) + 35,
        cooling: Math.random() > 0.2 ? "Excellent" : "Good",
        network: Math.random() > 0.1 ? "Stable" : "Busy",
      });
    };

    updateHealth();

    const interval = setInterval(updateHealth, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-7xl mx-auto mt-16 px-8">
      <div className="bg-slate-800 rounded-3xl p-8 shadow-xl">

        <h2 className="text-3xl font-bold text-cyan-400 mb-8">
          💻 System Health Overview
        </h2>

        <div className="space-y-8">

          <div>
            <div className="flex justify-between">
              <span>CPU Health</span>
              <span className="font-bold text-green-400">{health.cpu}%</span>
            </div>
            <ProgressBar value={health.cpu} color="bg-green-500" />
          </div>

          <div>
            <div className="flex justify-between">
              <span>GPU Health</span>
              <span className="font-bold text-cyan-400">{health.gpu}%</span>
            </div>
            <ProgressBar value={health.gpu} color="bg-cyan-500" />
          </div>

          <div>
            <div className="flex justify-between">
              <span>Memory Usage</span>
              <span className="font-bold text-yellow-400">{health.memory}%</span>
            </div>
            <ProgressBar value={health.memory} color="bg-yellow-500" />
          </div>

          <div>
            <div className="flex justify-between">
              <span>Disk Usage</span>
              <span className="font-bold text-orange-400">{health.disk}%</span>
            </div>
            <ProgressBar value={health.disk} color="bg-orange-500" />
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-6">

            <div className="bg-slate-700 rounded-xl p-5">
              <h3 className="text-lg font-bold text-cyan-300">
                Cooling Status
              </h3>

              <p className="text-2xl mt-2 text-green-400 font-bold">
                {health.cooling}
              </p>
            </div>

            <div className="bg-slate-700 rounded-xl p-5">
              <h3 className="text-lg font-bold text-cyan-300">
                Network Health
              </h3>

              <p className="text-2xl mt-2 text-green-400 font-bold">
                {health.network}
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default SystemHealth;