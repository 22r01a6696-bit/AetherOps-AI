import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

function LiveCharts() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = () => {
      fetch("http://127.0.0.1:5000/api/status")
        .then((res) => res.json())
        .then((status) => {
          const time = new Date().toLocaleTimeString();

          setData((prev) => {
            const updated = [
              ...prev,
              {
                time,
                gpu: status.gpu_temp,
                cpu: status.cpu_usage,
                power: status.power,
              },
            ];

            return updated.slice(-10);
          });
        })
        .catch((err) => console.log(err));
    };

    fetchData();

    const interval = setInterval(fetchData, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-7xl mx-auto mt-16 bg-slate-800 rounded-3xl p-8">

      <h2 className="text-4xl font-bold text-cyan-400 mb-8">
        Live AI Analytics
      </h2>

      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={data}>
          <CartesianGrid stroke="#334155" />

          <XAxis dataKey="time" stroke="#94a3b8" />

          <YAxis stroke="#94a3b8" />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="gpu"
            stroke="#ef4444"
            strokeWidth={3}
            name="GPU Temp"
          />

          <Line
            type="monotone"
            dataKey="cpu"
            stroke="#facc15"
            strokeWidth={3}
            name="CPU Usage"
          />

          <Line
            type="monotone"
            dataKey="power"
            stroke="#22c55e"
            strokeWidth={3}
            name="Power"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default LiveCharts;