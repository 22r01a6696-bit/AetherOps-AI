function GpuRack({ status }) {

  const gpus = status?.gpus || [];

  return (

    <div className="bg-slate-800 rounded-3xl p-8 mt-10">

      <h2 className="text-3xl font-bold text-cyan-400 mb-8">
        Live GPU Rack
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-5">

        {gpus.map((gpu) => (

          <div
            key={gpu.id}
            className="bg-slate-700 rounded-xl p-5 text-center shadow-lg hover:scale-105 transition"
          >

            <h3 className="text-lg font-bold">
              {gpu.id}
            </h3>

            <p
              className={`text-3xl font-bold mt-3 ${
                gpu.temp >= 90
                  ? "text-red-500"
                  : gpu.temp >= 80
                  ? "text-yellow-400"
                  : "text-green-400"
              }`}
            >
              {gpu.temp}°C
            </p>

            <p
              className={`mt-2 font-semibold ${
                gpu.status === "Critical"
                  ? "text-red-400"
                  : gpu.status === "Warning"
                  ? "text-yellow-400"
                  : "text-green-400"
              }`}
            >
              {gpu.status}
            </p>

            <div className="mt-3 text-sm text-gray-300">
              <p>CPU: {gpu.cpu}%</p>
              <p>Power: {gpu.power} W</p>
            </div>

          </div>

        ))}

      </div>

    </div>

  );

}

export default GpuRack;