import { useEffect, useState } from "react";

function AIRootCause() {

  const [analysis, setAnalysis] = useState({
    gpu: "Loading...",
    status: "",
    probability: "",
    downtime: "",
    causes: [],
    actions: [],
  });

  useEffect(() => {

    const fetchData = async () => {

      try {

        const res = await fetch("http://127.0.0.1:5000/api/rootcause");

        if (!res.ok) {
          throw new Error("API Error");
        }

        const data = await res.json();

        console.log("ROOT CAUSE DATA:", data);

        setAnalysis({
          gpu: data.gpu || "Unknown GPU",
          status: data.status || "Healthy",
          probability: data.probability || "0%",
          downtime: data.downtime || "0 Hours",
          causes: data.causes || [],
          actions: data.actions || [],
        });

      } catch (err) {

        console.log(err);

        setAnalysis({
          gpu: "Backend Offline",
          status: "Unknown",
          probability: "--",
          downtime: "--",
          causes: ["Cannot connect to Flask backend"],
          actions: ["Start Flask server"],
        });

      }

    };

    fetchData();

    const interval = setInterval(fetchData, 3000);

    return () => clearInterval(interval);

  }, []);

  return (

    <section className="max-w-7xl mx-auto px-8 py-16">

      <div className="bg-slate-800 rounded-3xl p-10 shadow-2xl border border-red-500/30">

        <h2 className="text-4xl font-bold text-red-400 mb-8">
          AI Root Cause Analysis
        </h2>

        <div className="grid md:grid-cols-2 gap-10">

          <div>

            <div className="bg-slate-900 rounded-xl p-6 mb-6">

              <p className="text-gray-400">
                Critical GPU
              </p>

              <h3 className="text-4xl font-bold text-cyan-400">
                {analysis.gpu}
              </h3>

            </div>

            <div className="bg-slate-900 rounded-xl p-6 mb-6">

              <p className="text-gray-400">
                Infrastructure Status
              </p>

              <h3
                className={`text-3xl font-bold ${
                  analysis.status === "Critical"
                    ? "text-red-500"
                    : analysis.status === "Warning"
                    ? "text-yellow-400"
                    : "text-green-400"
                }`}
              >
                {analysis.status}
              </h3>

            </div>

            <div className="bg-slate-900 rounded-xl p-6 mb-6">

              <p className="text-gray-400">
                Failure Probability
              </p>

              <h3 className="text-5xl font-bold text-yellow-400">
                {analysis.probability}
              </h3>

            </div>

            <div className="bg-green-500/10 rounded-xl p-6">

              <p className="text-gray-400">
                Estimated Downtime Saved
              </p>

              <h3 className="text-4xl font-bold text-green-400">
                {analysis.downtime}
              </h3>

            </div>

          </div>

          <div>

            <div className="bg-slate-900 rounded-xl p-6 mb-6">

              <h3 className="text-2xl font-bold text-red-400 mb-4">
                Root Cause Analysis
              </h3>

              {analysis.causes.length === 0 ? (

                <p className="text-gray-400">
                  No issues detected.
                </p>

              ) : (

                <ul className="space-y-3">

                  {analysis.causes.map((item, index) => (

                    <li
                      key={index}
                      className="text-white"
                    >
                      🔴 {item}
                    </li>

                  ))}

                </ul>

              )}

            </div>

            <div className="bg-slate-900 rounded-xl p-6">

              <h3 className="text-2xl font-bold text-cyan-400 mb-4">
                AI Recommended Actions
              </h3>

              {analysis.actions.length === 0 ? (

                <p className="text-gray-400">
                  No action required.
                </p>

              ) : (

                <ul className="space-y-3">

                  {analysis.actions.map((item, index) => (

                    <li
                      key={index}
                      className="text-white"
                    >
                      🚀 {item}
                    </li>

                  ))}

                </ul>

              )}

            </div>

          </div>

        </div>

      </div>

    </section>

  );

}

export default AIRootCause;