import { useState, useEffect } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

function LiveChart() {
  const [chartData, setChartData] = useState([
    { time: 1, gpu: 50 },
    { time: 2, gpu: 55 },
    { time: 3, gpu: 60 },
    { time: 4, gpu: 58 },
    { time: 5, gpu: 62 },
    { time: 6, gpu: 66 },
    { time: 7, gpu: 70 },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      fetch("http://127.0.0.1:5000/api/status")
        .then((res) => res.json())
        .then((data) => {
          setChartData((prev) => {
            const next = [...prev];

            next.shift();

            next.push({
              time: prev[prev.length - 1].time + 1,
              gpu: data.gpu_temp,
            });

            return next;
          });
        });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-slate-800 rounded-3xl p-8 shadow-xl">

      <h2 className="text-3xl font-bold text-white mb-6">
        Live GPU Temperature
      </h2>

      <div className="h-[400px]">

        <ResponsiveContainer width="100%" height="100%">

          <LineChart data={chartData}>

            <CartesianGrid stroke="#334155" />

            <XAxis dataKey="time" />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="gpu"
              stroke="#22d3ee"
              strokeWidth={4}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default LiveChart;