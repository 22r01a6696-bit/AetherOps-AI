function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-slate-950 text-white flex flex-col justify-center items-center text-center px-6"
    >
      <h1 className="text-7xl font-extrabold leading-tight">
        AI Infrastructure
        <br />
        Intelligence Platform
      </h1>

      <p className="mt-8 text-2xl text-gray-300 max-w-4xl">
        Predict Hardware Failure • Save Energy • Optimize AI Servers
      </p>

      <a
        href="#dashboard"
        className="mt-10 bg-cyan-500 hover:bg-cyan-600 px-10 py-4 rounded-xl text-xl font-bold transition duration-300 shadow-lg hover:scale-105"
      >
        Launch Dashboard
      </a>
    </section>
  );
}

export default Hero;