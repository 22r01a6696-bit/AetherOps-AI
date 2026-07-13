import { useEffect, useState } from "react";

function WorkloadMigration() {
  const [data, setData] = useState({
    source: "GPU-17",
    target: "GPU-08",
    workload: "LLM Training",
    status: "Migration Completed",
    downtime: "0 sec",
    confidence: "99%",
  });

  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/migration")
      .then((res) => res.json())
      .then((res) => setData(res))
      .catch(() => {});
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-8 py-16">

      <div className="bg-slate-800 rounded-3xl p-10">

        <h2 className="text-4xl font-bold text-cyan-400 mb-10">
          AI Auto Workload Migration
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-slate-900 rounded-xl p-6">

            <p className="text-gray-400">Source GPU</p>

            <h2 className="text-5xl font-bold text-red-500">
              {data.source}
            </h2>

          </div>

          <div className="bg-slate-900 rounded-xl p-6">

            <p className="text-gray-400">Target GPU</p>

            <h2 className="text-5xl font-bold text-green-400">
              {data.target}
            </h2>

          </div>

          <div className="bg-slate-900 rounded-xl p-6">

            <p className="text-gray-400">Current Workload</p>

            <h2 className="text-3xl font-bold text-cyan-400">
              {data.workload}
            </h2>

          </div>

          <div className="bg-slate-900 rounded-xl p-6">

            <p className="text-gray-400">Migration Status</p>

            <h2 className="text-3xl font-bold text-green-400">
              {data.status}
            </h2>

          </div>

        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-8">

          <div className="bg-green-500/10 rounded-xl p-6">

            <p>Downtime Saved</p>

            <h2 className="text-5xl font-bold text-green-400">
              {data.downtime}
            </h2>

          </div>

          <div className="bg-cyan-500/10 rounded-xl p-6">

            <p>AI Confidence</p>

            <h2 className="text-5xl font-bold text-cyan-400">
              {data.confidence}
            </h2>

          </div>

        </div>

      </div>

    </section>
  );
}

export default WorkloadMigration;