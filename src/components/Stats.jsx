import {
  FaServer,
  FaChartLine,
  FaBolt,
  FaLeaf,
} from "react-icons/fa";

function Stats() {
  return (
    <section className="bg-slate-950 py-20">
      <div className="max-w-7xl mx-auto px-8">

        <div className="grid md:grid-cols-4 gap-8">

          <div className="bg-slate-800 rounded-3xl p-8 text-center hover:bg-blue-700 transition duration-300 hover:-translate-y-2 shadow-xl">
            <FaServer className="text-5xl text-cyan-400 mx-auto mb-6" />
            <h2 className="text-5xl font-bold text-white">1024</h2>
            <p className="text-gray-300 mt-4 text-lg">
              Active Servers
            </p>
          </div>

          <div className="bg-slate-800 rounded-3xl p-8 text-center hover:bg-blue-700 transition duration-300 hover:-translate-y-2 shadow-xl">
            <FaChartLine className="text-5xl text-cyan-400 mx-auto mb-6" />
            <h2 className="text-5xl font-bold text-white">96%</h2>
            <p className="text-gray-300 mt-4 text-lg">
              Health Score
            </p>
          </div>

          <div className="bg-slate-800 rounded-3xl p-8 text-center hover:bg-blue-700 transition duration-300 hover:-translate-y-2 shadow-xl">
            <FaBolt className="text-5xl text-cyan-400 mx-auto mb-6" />
            <h2 className="text-5xl font-bold text-white">18%</h2>
            <p className="text-gray-300 mt-4 text-lg">
              Energy Saved
            </p>
          </div>

          <div className="bg-slate-800 rounded-3xl p-8 text-center hover:bg-blue-700 transition duration-300 hover:-translate-y-2 shadow-xl">
            <FaLeaf className="text-5xl text-cyan-400 mx-auto mb-6" />
            <h2 className="text-5xl font-bold text-white">₹2.4 Cr</h2>
            <p className="text-gray-300 mt-4 text-lg">
              Estimated Savings
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Stats;