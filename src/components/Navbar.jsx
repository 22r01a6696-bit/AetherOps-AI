import { FaRobot, FaBell, FaCircle, FaUserCircle } from "react-icons/fa";

function Navbar() {
  const user = JSON.parse(localStorage.getItem("aetherops_user"));

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/90 border-b border-cyan-500/20 shadow-2xl">

      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">

        {/* Logo */}

        <div className="flex items-center gap-4">

          <div className="bg-cyan-500/20 p-3 rounded-2xl">
            <FaRobot className="text-cyan-400 text-3xl" />
          </div>

          <div>

            <h1 className="text-4xl font-extrabold bg-gradient-to-r from-cyan-400 via-sky-300 to-white bg-clip-text text-transparent">
              AetherOps AI
            </h1>

            <p className="text-xs tracking-widest text-gray-400 uppercase">
              Enterprise Infrastructure Intelligence
            </p>

          </div>

        </div>

        {/* Menu */}

        <div className="hidden lg:flex items-center gap-10 text-lg">

          <a href="#home" className="hover:text-cyan-400 transition">
            Home
          </a>

          <a href="#features" className="hover:text-cyan-400 transition">
            Features
          </a>

          <a href="#dashboard" className="hover:text-cyan-400 transition">
            Dashboard
          </a>

          <a href="#contact" className="hover:text-cyan-400 transition">
            Contact
          </a>

        </div>

        {/* Right Side */}

        <div className="flex items-center gap-6">

          <div className="flex items-center gap-2 bg-green-500/10 px-4 py-2 rounded-full">

            <FaCircle className="text-green-400 text-xs animate-pulse" />

            <span className="text-green-400 font-semibold">
              LIVE
            </span>

          </div>

          <div className="relative cursor-pointer">

            <FaBell className="text-2xl text-cyan-400 hover:scale-110 transition" />

            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              3
            </span>

          </div>

          <div className="flex items-center gap-3 bg-slate-800 px-4 py-2 rounded-xl">

            <FaUserCircle className="text-3xl text-cyan-400" />

            <div>

              <h3 className="font-bold">
                {user?.username || "Admin"}
              </h3>

              <p className="text-xs text-gray-400">
                {user?.role || "Administrator"}
              </p>

            </div>

          </div>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;