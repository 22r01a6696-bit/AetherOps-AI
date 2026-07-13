import { useEffect, useState } from "react";

function AIForecast() {
  const [forecast, setForecast] = useState({
    current: 0,
    five: 0,
    ten: 0,
    fifteen: 0,
    risk: "Low",
    trend: "Stable",
  });

  useEffect(() => {
    const updateForecast = async () => {
      try {
        const res = await fetch("http://127.0.0.1:5000/api/status");
        const data = await res.json();

        const current = data.gpu_temp;

        let five = current;
        let ten = current;
        let fifteen = current;

        if (current >= 90) {
          five = current + 2;
          ten = current + 4;
          fifteen = current + 6;
        } else if (current >= 80) {
          five = current + 1;
          ten = current + 2;
          fifteen = current + 3;
        } else {
          five = Math.max(current - 1, 50);
          ten = Math.max(current - 2, 50);
          fifteen = Math.max(current - 3, 50);
        }

        let risk = "Low";

        if (fifteen >= 90) risk = "Critical";
        else if (fifteen >= 80) risk = "Medium";

        let trend = "Stable";

        if (fifteen > current)
          trend = "Increasing";
        else if (fifteen < current)
          trend = "Cooling";

        setForecast({
          current,
          five,
          ten,
          fifteen,
          risk,
          trend,
        });

      } catch (err) {
        console.log(err);
      }
    };

    updateForecast();

    const interval = setInterval(updateForecast, 2000);

    return () => clearInterval(interval);

  }, []);

  return (
    <div className="max-w-7xl mx-auto mt-16 px-8">

      <div className="bg-slate-800 rounded-3xl p-8 shadow-xl">

        <h2 className="text-3xl font-bold text-cyan-400 mb-8">
          📈 AI Temperature Forecast
        </h2>

        <div className="grid md:grid-cols-4 gap-6">

          <div className="bg-slate-700 rounded-xl p-6 text-center">
            <p>Current</p>
            <h3 className="text-4xl font-bold text-cyan-400">
              {forecast.current}°C
            </h3>
          </div>

          <div className="bg-slate-700 rounded-xl p-6 text-center">
            <p>5 Minutes</p>
            <h3 className="text-4xl font-bold text-green-400">
              {forecast.five}°C
            </h3>
          </div>

          <div className="bg-slate-700 rounded-xl p-6 text-center">
            <p>10 Minutes</p>
            <h3 className="text-4xl font-bold text-yellow-400">
              {forecast.ten}°C
            </h3>
          </div>

          <div className="bg-slate-700 rounded-xl p-6 text-center">
            <p>15 Minutes</p>
            <h3 className="text-4xl font-bold text-red-400">
              {forecast.fifteen}°C
            </h3>
          </div>

        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-8">

          <div className="bg-slate-700 rounded-xl p-6">

            <h3 className="text-2xl font-bold text-cyan-400 mb-4">
              AI Risk Assessment
            </h3>

            <h2
              className={`text-4xl font-bold ${
                forecast.risk === "Critical"
                  ? "text-red-400"
                  : forecast.risk === "Medium"
                  ? "text-yellow-400"
                  : "text-green-400"
              }`}
            >
              {forecast.risk}
            </h2>

          </div>

          <div className="bg-slate-700 rounded-xl p-6">

            <h3 className="text-2xl font-bold text-cyan-400 mb-4">
              Temperature Trend
            </h3>

            <h2
              className={`text-4xl font-bold ${
                forecast.trend === "Increasing"
                  ? "text-red-400"
                  : forecast.trend === "Cooling"
                  ? "text-green-400"
                  : "text-yellow-400"
              }`}
            >
              {forecast.trend}
            </h2>

          </div>

        </div>

        <div className="mt-8 bg-slate-700 rounded-xl p-6">

          <h3 className="text-2xl font-bold text-cyan-400 mb-3">
            AI Insight
          </h3>

          <p className="text-lg text-gray-300">

            {forecast.risk === "Critical"
              ? "AI predicts the GPU temperature will continue increasing. Immediate workload migration and cooling optimization are recommended."
              : forecast.risk === "Medium"
              ? "AI predicts moderate thermal growth. Monitor workload and improve airflow."
              : "AI predicts stable infrastructure with no immediate thermal risk."}

          </p>

        </div>

      </div>

    </div>
  );
}

export default AIForecast;