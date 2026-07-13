import { useEffect, useState } from "react";

function ExecutiveSummary() {
  const [report, setReport] = useState({
    health: "",
    uptime: "",
    power_saved: "",
    cost_saved: "",
    predicted_failures: 0,
    prevented_failures: 0,
    recommendation: "",
  });

  useEffect(() => {

    const fetchData = () => {

      fetch("http://127.0.0.1:5000/api/executive")
        .then((res) => res.json())
        .then((data) => setReport(data))
        .catch((err) => console.log(err));

    };

    fetchData();

    const interval = setInterval(fetchData, 2000);

    return () => clearInterval(interval);

  }, []);

  return (
    <section className="max-w-7xl mx-auto px-8 py-16">

      <div className="bg-slate-800 rounded-3xl p-10 shadow-2xl">

        <h2 className="text-4xl font-bold text-cyan-400 mb-10">
          Executive Summary
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-slate-900 rounded-xl p-6">
            <p className="text-gray-400">Infrastructure Health</p>
            <h3 className="text-5xl font-bold text-green-400">
              {report.health}
            </h3>
          </div>

          <div className="bg-slate-900 rounded-xl p-6">
            <p className="text-gray-400">System Uptime</p>
            <h3 className="text-5xl font-bold text-cyan-400">
              {report.uptime}
            </h3>
          </div>

          <div className="bg-slate-900 rounded-xl p-6">
            <p className="text-gray-400">Power Saved</p>
            <h3 className="text-5xl font-bold text-yellow-400">
              {report.power_saved}
            </h3>
          </div>

          <div className="bg-slate-900 rounded-xl p-6">
            <p className="text-gray-400">Estimated Cost Saved</p>
            <h3 className="text-4xl font-bold text-green-400">
              {report.cost_saved}
            </h3>
          </div>

          <div className="bg-slate-900 rounded-xl p-6">
            <p className="text-gray-400">Predicted Failures</p>
            <h3 className="text-5xl font-bold text-red-400">
              {report.predicted_failures}
            </h3>
          </div>

          <div className="bg-slate-900 rounded-xl p-6">
            <p className="text-gray-400">Failures Prevented</p>
            <h3 className="text-5xl font-bold text-green-400">
              {report.prevented_failures}
            </h3>
          </div>

        </div>

        <div className="bg-cyan-500/10 border border-cyan-500 rounded-xl mt-8 p-6">

          <h3 className="text-2xl font-bold text-cyan-400 mb-3">
            AI Recommendation
          </h3>

          <p className="text-xl font-semibold">
            {report.recommendation}
          </p>

        </div>

      </div>

    </section>
  );
}

export default ExecutiveSummary;