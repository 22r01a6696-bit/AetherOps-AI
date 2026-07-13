import { useEffect, useState } from "react";

function AIPredictor({ status }) {
  const [data, setData] = useState({
    gpu: "",
    temp: 0,
    probability: 0,
    failure: "",
    confidence: "98%",
  });

  useEffect(() => {
  if (!status) return;

  setData({
    gpu: status.hottest_gpu,
    temp: status.gpu_temp,
    probability: status.failure_probability,
    failure: status.estimated_failure,
    confidence: status.confidence,
  });
}, [status]);
  return (
    <div className="max-w-7xl mx-auto mt-16 px-8">
      <div className="bg-slate-800 rounded-3xl p-8">

        <h2 className="text-3xl font-bold text-red-500 mb-8">
          AI Predictive Failure Analysis
        </h2>

        <div className="grid md:grid-cols-5 gap-5">

          <div className="bg-slate-700 rounded-xl p-5 text-center">
            <p>GPU</p>
            <h2 className="text-3xl font-bold text-cyan-400">
              {data.gpu}
            </h2>
          </div>

          <div className="bg-slate-700 rounded-xl p-5 text-center">
            <p>Temperature</p>
            <h2 className="text-4xl font-bold text-red-400">
              {data.temp}°C
            </h2>
          </div>

          <div className="bg-slate-700 rounded-xl p-5 text-center">
            <p>Failure Chance</p>
            <h2 className="text-4xl font-bold text-yellow-400">
              {data.probability}%
            </h2>
          </div>

          <div className="bg-slate-700 rounded-xl p-5 text-center">
            <p>Estimated Failure</p>
            <h2 className="text-3xl font-bold text-orange-400">
              {data.failure}
            </h2>
          </div>

          <div className="bg-red-600 rounded-xl p-5 text-center">
            <p>AI Recommendation</p>
            <h2 className="text-xl font-bold mt-3">
              Move Workload
            </h2>
          </div>

        </div>

      </div>
    </div>
  );
}

export default AIPredictor;