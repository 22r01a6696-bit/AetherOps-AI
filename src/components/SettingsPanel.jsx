import { useState } from "react";

function SettingsPanel() {
  const [settings, setSettings] = useState({
    threshold: 90,
    refresh: 2,
    autoAI: true,
    emailAlerts: true,
    darkMode: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setSettings({
      ...settings,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const saveSettings = () => {
    alert("✅ Settings Saved Successfully!");
  };

  return (
    <div className="max-w-7xl mx-auto mt-16 px-8">

      <div className="bg-slate-800 rounded-3xl p-8 shadow-xl">

        <h2 className="text-3xl font-bold text-cyan-400 mb-8">
          ⚙️ AI Settings Panel
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          <div>
            <label className="block mb-2 text-lg">
              GPU Alert Temperature (°C)
            </label>

            <input
              type="number"
              name="threshold"
              value={settings.threshold}
              onChange={handleChange}
              className="w-full bg-slate-700 rounded-xl p-4 outline-none"
            />
          </div>

          <div>
            <label className="block mb-2 text-lg">
              Refresh Rate (Seconds)
            </label>

            <input
              type="number"
              name="refresh"
              value={settings.refresh}
              onChange={handleChange}
              className="w-full bg-slate-700 rounded-xl p-4 outline-none"
            />
          </div>

        </div>

        <div className="space-y-6 mt-10">

          <label className="flex justify-between items-center bg-slate-700 p-5 rounded-xl">
            <span className="text-lg">🤖 Auto AI Recommendation</span>

            <input
              type="checkbox"
              name="autoAI"
              checked={settings.autoAI}
              onChange={handleChange}
              className="w-6 h-6"
            />
          </label>

          <label className="flex justify-between items-center bg-slate-700 p-5 rounded-xl">
            <span className="text-lg">📧 Email Alerts</span>

            <input
              type="checkbox"
              name="emailAlerts"
              checked={settings.emailAlerts}
              onChange={handleChange}
              className="w-6 h-6"
            />
          </label>

          <label className="flex justify-between items-center bg-slate-700 p-5 rounded-xl">
            <span className="text-lg">🌙 Dark Mode</span>

            <input
              type="checkbox"
              name="darkMode"
              checked={settings.darkMode}
              onChange={handleChange}
              className="w-6 h-6"
            />
          </label>

        </div>

        <button
          onClick={saveSettings}
          className="mt-10 w-full bg-cyan-500 hover:bg-cyan-600 rounded-xl py-4 text-xl font-bold"
        >
          Save Settings
        </button>

      </div>

    </div>
  );
}

export default SettingsPanel;