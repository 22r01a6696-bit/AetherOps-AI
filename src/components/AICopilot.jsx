import { useState } from "react";

function AICopilot() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState(
    "👋 Welcome to AetherOps AI.\n\nAsk me about GPU health, infrastructure summary, power consumption or AI recommendations."
  );
  const [loading, setLoading] = useState(false);

  const askAI = async () => {
    if (!question.trim()) return;

    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:5000/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: question,
        }),
      });

      if (!res.ok) {
        throw new Error("Backend Error");
      }

      const data = await res.json();

      setAnswer(data.answer);
    } catch (error) {
      console.error(error);
      setAnswer("❌ Unable to connect to the AI backend.");
    }

    setLoading(false);
  };

  const quickQuestion = (text) => {
    setQuestion(text);
  };

  return (
    <div className="max-w-7xl mx-auto mt-16 px-8">

      <div className="bg-slate-800 rounded-3xl p-8 shadow-xl">

        <h2 className="text-4xl font-bold text-cyan-400 mb-4">
          🤖 AI Infrastructure Copilot
        </h2>

        <p className="text-gray-300 mb-6">
          Ask questions about your AI infrastructure.
        </p>

        <div className="flex flex-wrap gap-3 mb-6">

          <button
            onClick={() => quickQuestion("Show infrastructure summary")}
            className="bg-slate-700 hover:bg-cyan-600 px-4 py-2 rounded-lg"
          >
            Infrastructure Summary
          </button>

          <button
            onClick={() => quickQuestion("Why is GPU failing?")}
            className="bg-slate-700 hover:bg-cyan-600 px-4 py-2 rounded-lg"
          >
            GPU Failure
          </button>

          <button
            onClick={() => quickQuestion("Show temperature")}
            className="bg-slate-700 hover:bg-cyan-600 px-4 py-2 rounded-lg"
          >
            Temperature
          </button>

          <button
            onClick={() => quickQuestion("Show power")}
            className="bg-slate-700 hover:bg-cyan-600 px-4 py-2 rounded-lg"
          >
            Power
          </button>

          <button
            onClick={() => quickQuestion("Give AI recommendations")}
            className="bg-slate-700 hover:bg-cyan-600 px-4 py-2 rounded-lg"
          >
            AI Recommendations
          </button>

        </div>

        <div className="flex gap-4">

          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                askAI();
              }
            }}
            placeholder="Ask AetherOps AI..."
            className="flex-1 bg-slate-700 rounded-xl p-4 outline-none text-white"
          />

          <button
            onClick={askAI}
            disabled={loading}
            className="bg-cyan-500 hover:bg-cyan-600 px-8 rounded-xl font-bold disabled:opacity-50"
          >
            {loading ? "Thinking..." : "Ask AI"}
          </button>

        </div>

        <div className="bg-slate-900 rounded-xl mt-8 p-6 min-h-[220px]">

          <h3 className="text-cyan-400 text-2xl mb-4">
            AI Response
          </h3>

          <pre className="text-green-400 whitespace-pre-wrap text-lg">
            {answer}
          </pre>

        </div>

      </div>

    </div>
  );
}

export default AICopilot;