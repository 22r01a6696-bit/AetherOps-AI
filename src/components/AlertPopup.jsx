import { useEffect, useState } from "react";

function AlertPopup({
  gpuTemp,
  gpu = "Unknown GPU",
  recommendation = "Move Workload",
  confidence = "98%"
}) {

  const [show, setShow] = useState(false);

  useEffect(() => {

    if (gpuTemp >= 90) {

      setShow(true);

      const timer = setTimeout(() => {
        setShow(false);
      }, 5000);

      return () => clearTimeout(timer);

    }

  }, [gpuTemp, gpu]);

  if (!show) return null;

  return (

    <div className="fixed top-6 right-6 z-50">

      <div className="bg-red-600 rounded-2xl shadow-2xl p-6 w-96 border-4 border-red-400 animate-bounce">

        <h2 className="text-2xl font-bold text-white">
          🚨 AI ALERT
        </h2>

        <hr className="my-4 border-red-300" />

        <p className="text-white text-lg">
          Critical GPU
        </p>

        <h3 className="text-3xl font-bold text-cyan-200">
          {gpu}
        </h3>

        <h2 className="text-5xl font-bold text-yellow-300 mt-3">
          {gpuTemp}°C
        </h2>

        <div className="mt-5">

          <p className="text-white">
            Recommendation
          </p>

          <h4 className="text-xl font-bold text-cyan-200">
            {recommendation}
          </h4>

          <p className="text-white mt-3">
            Confidence
          </p>

          <h4 className="text-2xl font-bold text-green-300">
            {confidence}
          </h4>

        </div>

        <button
          onClick={() => setShow(false)}
          className="mt-6 w-full bg-white text-red-600 font-bold rounded-xl py-3 hover:bg-gray-200"
        >
          Dismiss
        </button>

      </div>

    </div>

  );

}

export default AlertPopup;