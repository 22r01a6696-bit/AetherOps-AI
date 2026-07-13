import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Features from "./components/Features";
import Dashboard from "./components/Dashboard";
import AICopilot from "./components/AICopilot";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Login from "./components/Login";

function App() {
  const [user, setUser] = useState(null);

  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <>
      {/* Logged In User */}

      <div className="fixed top-5 right-5 z-50 bg-slate-800 text-white px-5 py-3 rounded-xl shadow-xl flex items-center gap-4">

        <div>
          <h3 className="font-bold text-cyan-400">
            {user.username}
          </h3>

          <p className="text-sm text-gray-300">
            {user.role}
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg"
        >
          Logout
        </button>

      </div>

      <Navbar />

      <Hero />

      <Stats />

      <Features />

      {/* Pass user role */}
      <Dashboard role={user.role} />

      {/* Engineer & Admin only */}
      {(user.role === "Admin" || user.role === "Engineer") && (
        <AICopilot />
      )}

      <Contact />

      <Footer />
    </>
  );
}

export default App;