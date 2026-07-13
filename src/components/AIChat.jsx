import { useState } from "react";

function AIChat() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "AI",
      text: "Hello 👋 I'm your AI Infrastructure Copilot. Ask me anything about your GPU infrastructure.",
    },
  ]);

  const sendQuestion = async () => {
    if (question.trim() === "") return;

    const userMessage = {
      sender: "You",
      text: question,
    };

    setMessages((prev) => [...prev, userMessage]);

    try {
      const response = await fetch("http://127.0.0.1:5000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: question,
        }),
      });

      const data = await response.json();

      const aiMessage = {
        sender: "AI",
        text: data.answer,
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "AI",
          text: "Unable to connect to AI Server.",
        },
      ]);
    }

    setQuestion("");
  };

  return (
    <div className="max-w-7xl mx-auto mt-12 px-8">

      <div className="bg-slate-800 rounded-3xl p-8">

        <h2 className="text-3xl font-bold text-cyan-400 mb-6">
          🤖 AI Infrastructure Copilot
        </h2>

        <div className="bg-slate-900 rounded-xl h-96 overflow-y-auto p-5 space-y-4">

          {messages.map((msg, index) => (

            <div
              key={index}
              className={
                msg.sender === "AI"
                  ? "text-green-400"
                  : "text-cyan-300 text-right"
              }
            >
              <strong>{msg.sender}</strong>

              <p>{msg.text}</p>

            </div>

          ))}

        </div>

        <div className="flex mt-6 gap-4">

          <input
            className="flex-1 rounded-xl bg-slate-700 p-4 outline-none"
            placeholder="Ask AI anything..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />

          <button
            onClick={sendQuestion}
            className="bg-cyan-500 hover:bg-cyan-600 px-8 rounded-xl font-bold"
          >
            Send
          </button>

        </div>

      </div>

    </div>
  );
}

export default AIChat;