import { useState } from "react";

function DataCenterMap() {
  const [selectedGPU, setSelectedGPU] = useState(null);

  const gpus = [
    { id: "GPU-01", status: "Healthy", temp: 61, power: 290 },
    { id: "GPU-02", status: "Healthy", temp: 63, power: 300 },
    { id: "GPU-03", status: "Critical", temp: 91, power: 382 },
    { id: "GPU-04", status: "Warning", temp: 80, power: 340 },

    { id: "GPU-05", status: "Healthy", temp: 59, power: 281 },
    { id: "GPU-06", status: "Healthy", temp: 60, power: 285 },
    { id: "GPU-07", status: "Critical", temp: 94, power: 392 },
    { id: "GPU-08", status: "Healthy", temp: 65, power: 295 },

    { id: "GPU-09", status: "Healthy", temp: 62, power: 301 },
    { id: "GPU-10", status: "Warning", temp: 79, power: 330 },
    { id: "GPU-11", status: "Healthy", temp: 63, power: 292 },
    { id: "GPU-12", status: "Critical", temp: 92, power: 388 },

    { id: "GPU-13", status: "Healthy", temp: 64, power: 297 },
    { id: "GPU-14", status: "Healthy", temp: 60, power: 287 },
    { id: "GPU-15", status: "Healthy", temp: 58, power: 280 },
    { id: "GPU-16", status: "Healthy", temp: 61, power: 289 },
  ];

  const getColor = (status) => {
    if (status === "Healthy") return "bg-green-600";
    if (status === "Warning") return "bg-yellow-500";
    return "bg-red-600";
  };

  return (
    <div className="max-w-7xl mx-auto mt-16 px-8">
      <div className="bg-slate-800 rounded-3xl p-8">

        <h2 className="text-4xl font-bold text-cyan-400 mb-8">
          Data Center Infrastructure
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {gpus.map((gpu) => (
            <div
              key={gpu.id}
              onClick={() => setSelectedGPU(gpu)}
              className={`${getColor(
                gpu.status
              )} rounded-xl p-6 cursor-pointer hover:scale-105 transition duration-300`}
            >
              <h3 className="text-2xl font-bold">{gpu.id}</h3>

              <p className="mt-2">{gpu.status}</p>

              <p className="mt-2 text-xl font-bold">
                {gpu.temp}°C
              </p>
            </div>
          ))}
        </div>

        {selectedGPU && (
          <div className="mt-10 bg-slate-900 rounded-2xl p-8">

            <h2 className="text-3xl font-bold text-cyan-400 mb-8">
              {selectedGPU.id} Details
            </h2>

            <div className="grid md:grid-cols-2 gap-6">

              <div className="bg-slate-800 rounded-xl p-5">
                <p>Temperature</p>
                <h3 className="text-4xl font-bold text-red-400">
                  {selectedGPU.temp}°C
                </h3>
              </div>

              <div className="bg-slate-800 rounded-xl p-5">
                <p>Power</p>
                <h3 className="text-4xl font-bold text-yellow-400">
                  {selectedGPU.power} W
                </h3>
              </div>

              <div className="bg-slate-800 rounded-xl p-5">
                <p>Status</p>
                <h3 className="text-3xl font-bold">
                  {selectedGPU.status}
                </h3>
              </div>

              <div className="bg-slate-800 rounded-xl p-5">
                <p>Failure Probability</p>

                <h3 className="text-4xl font-bold text-orange-400">
                  {selectedGPU.status === "Critical"
                    ? "94%"
                    : selectedGPU.status === "Warning"
                    ? "68%"
                    : "12%"}
                </h3>
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}

export default DataCenterMap;