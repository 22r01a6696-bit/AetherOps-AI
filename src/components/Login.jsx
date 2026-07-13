import { useState } from "react";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const users = [
    {
      username: "admin",
      password: "admin123",
      role: "Admin",
    },
    {
      username: "engineer",
      password: "engineer123",
      role: "Engineer",
    },
    {
      username: "viewer",
      password: "viewer123",
      role: "Viewer",
    },
  ];

  const handleLogin = () => {
    if (!username || !password) {
      alert("Please enter Username and Password.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const user = users.find(
        (u) =>
          u.username === username &&
          u.password === password
      );

      if (!user) {
        setLoading(false);
        alert("❌ Invalid Username or Password");
        return;
      }

      setLoading(false);

      onLogin(user);
    }, 1200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 text-white">

      <div className="bg-slate-800 w-[450px] rounded-3xl shadow-2xl p-10">

        <div className="text-center mb-8">

          <h1 className="text-5xl font-bold text-cyan-400">
            AetherOps AI
          </h1>

          <p className="text-gray-400 mt-3">
            AI Infrastructure Intelligence Platform
          </p>

        </div>

        <div className="space-y-6">

          <div>

            <label className="block mb-2">
              Username
            </label>

            <input
              type="text"
              placeholder="Enter Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-slate-700 rounded-xl p-4 outline-none"
            />

          </div>

          <div>

            <label className="block mb-2">
              Password
            </label>

            <div className="flex">

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="flex-1 bg-slate-700 rounded-l-xl p-4 outline-none"
              />

              <button
                onClick={() => setShowPassword(!showPassword)}
                className="bg-slate-600 px-5 rounded-r-xl"
              >
                {showPassword ? "Hide" : "Show"}
              </button>

            </div>

          </div>

          <button
            onClick={handleLogin}
            className="w-full bg-cyan-500 hover:bg-cyan-600 rounded-xl py-4 text-xl font-bold"
          >
            {loading ? "Logging In..." : "Login"}
          </button>

        </div>

        <div className="mt-10 bg-slate-700 rounded-xl p-5">

          <h3 className="text-cyan-400 text-xl font-bold mb-4">
            Demo Accounts
          </h3>

          <p>
            👑 Admin
          </p>

          <p className="text-gray-300">
            admin / admin123
          </p>

          <br />

          <p>
            👨‍💻 Engineer
          </p>

          <p className="text-gray-300">
            engineer / engineer123
          </p>

          <br />

          <p>
            👀 Viewer
          </p>

          <p className="text-gray-300">
            viewer / viewer123
          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;