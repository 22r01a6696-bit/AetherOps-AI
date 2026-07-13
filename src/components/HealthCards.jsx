function HealthCards({ data }) {

  const gpuColor =
    data.gpu_temp >= 85
      ? "text-red-400"
      : data.gpu_temp >= 75
      ? "text-yellow-400"
      : "text-green-400";

  const predictionColor =
    data.prediction === "Failure Expected"
      ? "text-red-400"
      : data.prediction === "Warning"
      ? "text-yellow-400"
      : "text-green-400";

  return (
    <div className="grid md:grid-cols-4 gap-6 mt-10">

      <div className="bg-slate-800 rounded-2xl p-6 shadow-xl">

        <p className="text-gray-400">
          GPU Temperature
        </p>

        <h2 className={`text-5xl font-bold mt-3 ${gpuColor}`}>
          {data.gpu_temp}°C
        </h2>

      </div>

      <div className="bg-slate-800 rounded-2xl p-6 shadow-xl">

        <p className="text-gray-400">
          CPU Usage
        </p>

        <h2 className="text-5xl font-bold text-cyan-400 mt-3">
          {data.cpu_usage}%
        </h2>

      </div>

      <div className="bg-slate-800 rounded-2xl p-6 shadow-xl">

        <p className="text-gray-400">
          Power
        </p>

        <h2 className="text-5xl font-bold text-orange-400 mt-3">
          {data.power}W
        </h2>

      </div>

      <div className="bg-slate-800 rounded-2xl p-6 shadow-xl">

        <p className="text-gray-400">
          AI Prediction
        </p>

        <h2 className={`text-3xl font-bold mt-3 ${predictionColor}`}>
          {data.prediction}
        </h2>

      </div>

    </div>
  );
}

export default HealthCards;