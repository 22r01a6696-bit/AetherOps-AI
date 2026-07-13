function AlertPanel({ data }) {
  if (data.gpu_temp < 85) {
    return (
      <div className="mt-10 bg-green-600 rounded-2xl p-6 shadow-xl">
        <h2 className="text-3xl font-bold">
          ✅ System Healthy
        </h2>

        <p className="mt-3 text-lg">
          All AI servers are operating normally.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-10 bg-red-600 rounded-2xl p-6 shadow-xl animate-pulse">

      <h2 className="text-3xl font-bold">
        🚨 CRITICAL ALERT
      </h2>

      <div className="mt-5 space-y-3">

        <p className="text-xl">
          GPU Temperature : <b>{data.gpu_temp}°C</b>
        </p>

        <p className="text-xl">
          Prediction : <b>{data.prediction}</b>
        </p>

        <p className="text-xl">
          Confidence : <b>{data.confidence}</b>
        </p>

        <p className="text-xl">
          Recommended Action:
        </p>

        <ul className="list-disc ml-8 text-lg">
          <li>Move workload to GPU-15</li>
          <li>Reduce GPU clock by 5%</li>
          <li>Schedule maintenance</li>
        </ul>

      </div>

    </div>
  );
}

export default AlertPanel;