import { useState } from "react";
import { Bot, X, Minus, Send } from "lucide-react";
import { askCampusAI } from "../services/aiService";
import { useData } from "../context/DataContext";

export default function FloatingAIWidget() {
  const { attendance, assignments, materials } = useData();
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi! I'm CampusConnect AI. Ask me about attendance, assignments, timetable, or study notes.",
    },
  ]);

  const handleSend = async (e) => {
    e.preventDefault();
    const prompt = input.trim();
    if (!prompt || loading) return;
    setMessages((prev) => [...prev, { role: "user", text: prompt }]);
    setInput("");
    setLoading(true);
    const res = await askCampusAI(prompt, { attendance, assignments, materials });
    setMessages((prev) => [...prev, { role: "assistant", text: res.text }]);
    setLoading(false);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {!open ? (
        <button
          type="button"
          onClick={() => {
            setOpen(true);
            setMinimized(false);
          }}
          aria-label="Open AI Assistant"
          className="flex h-13 w-13 items-center justify-center rounded-full bg-[#2563EB] text-white shadow-xl hover:bg-[#1d4ed8] transition-colors"
        >
          <Bot size={22} />
        </button>
      ) : (
        <div className="w-[340px] max-w-[calc(100vw-2.5rem)] rounded-2xl border border-slate-700/60 bg-[#1E293B] text-slate-100 shadow-2xl overflow-hidden">
          <div className="flex items-center justify-between bg-[#172554] px-4 py-3 text-white">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Bot size={17} className="text-[#06B6D4]" />
              CampusConnect AI
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setMinimized((m) => !m)}
                aria-label="Minimize AI chat"
                className="p-1 rounded hover:bg-white/10"
              >
                <Minus size={15} />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close AI chat"
                className="p-1 rounded hover:bg-white/10"
              >
                <X size={15} />
              </button>
            </div>
          </div>

          {!minimized && (
            <>
              <div className="h-72 overflow-y-auto p-3.5 space-y-2.5 text-xs">
                {messages.map((m, idx) => (
                  <div
                    key={idx}
                    className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-xl px-3 py-2 whitespace-pre-line ${
                        m.role === "user"
                          ? "bg-[#2563EB] text-white"
                          : "bg-slate-800 text-slate-100 border border-slate-700"
                      }`}
                    >
                      {m.text}
                    </div>
                  </div>
                ))}
                {loading && <p className="text-slate-400 italic">Thinking...</p>}
              </div>

              <form onSubmit={handleSend} className="flex items-center gap-2 border-t border-slate-700/70 p-2.5">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask anything..."
                  className="flex-1 rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-2 text-xs text-white outline-none focus:border-[#06B6D4]"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="rounded-lg bg-[#2563EB] p-2 text-white hover:bg-[#1d4ed8] disabled:opacity-50"
                >
                  <Send size={14} />
                </button>
              </form>
            </>
          )}
        </div>
      )}
    </div>
  );
}
