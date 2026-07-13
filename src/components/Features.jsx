import {
  FaMicrochip,
  FaBolt,
  FaBrain,
  FaShieldAlt,
} from "react-icons/fa";

function Features() {
  return (
    <section
      id="features"
      className="bg-slate-950 text-white py-24"
    >
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-5xl font-bold text-center text-cyan-400 mb-16">
          Why AetherOps AI?
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-slate-800 rounded-3xl p-10 hover:bg-blue-700 transition duration-300 hover:-translate-y-2 shadow-xl">
            <FaMicrochip className="text-5xl text-cyan-400 mb-6" />

            <h3 className="text-3xl font-bold mb-4">
              Predict Hardware Failure
            </h3>

            <p className="text-gray-300 text-lg leading-8">
              AI continuously monitors GPU, CPU and server health to detect
              failures before they happen, reducing downtime.
            </p>
          </div>

          <div className="bg-slate-800 rounded-3xl p-10 hover:bg-blue-700 transition duration-300 hover:-translate-y-2 shadow-xl">
            <FaBolt className="text-5xl text-cyan-400 mb-6" />

            <h3 className="text-3xl font-bold mb-4">
              Save Energy
            </h3>

            <p className="text-gray-300 text-lg leading-8">
              Automatically optimize workloads to reduce electricity
              consumption and lower operational costs.
            </p>
          </div>

          <div className="bg-slate-800 rounded-3xl p-10 hover:bg-blue-700 transition duration-300 hover:-translate-y-2 shadow-xl">
            <FaBrain className="text-5xl text-cyan-400 mb-6" />

            <h3 className="text-3xl font-bold mb-4">
              AI Optimization
            </h3>

            <p className="text-gray-300 text-lg leading-8">
              Machine learning analyzes infrastructure performance and
              recommends the best server allocation automatically.
            </p>
          </div>

          <div className="bg-slate-800 rounded-3xl p-10 hover:bg-blue-700 transition duration-300 hover:-translate-y-2 shadow-xl">
            <FaShieldAlt className="text-5xl text-cyan-400 mb-6" />

            <h3 className="text-3xl font-bold mb-4">
              Secure Infrastructure
            </h3>

            <p className="text-gray-300 text-lg leading-8">
              Monitor server health, detect anomalies and keep AI
              infrastructure reliable with real-time alerts.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Features;