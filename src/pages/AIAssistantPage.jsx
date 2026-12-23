import { useState } from "react";
import { Bot, Send, Sparkles, Mic, Volume2 } from "lucide-react";
import { askCampusAI } from "../services/aiService";
import { useData } from "../context/DataContext";

const SUGGESTIONS = [
  "Check my attendance status",
  "What are my pending assignments?",
  "Summarize my recent study notes",
  "Generate 3 practice questions",
  "Show my class timetable",
];

export default function AIAssistantPage() {
  const { attendance, assignments, materials } = useData();
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello! I'm CampusConnect AI. Ask me about your attendance, assignments, timetable, or request note summaries and practice questions.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);

  const startVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      setInput(transcript);
    };
    recognition.start();
  };

  const handleSend = async (textOverride) => {
    const prompt = (textOverride ?? input).trim();
    if (!prompt || loading) return;

    setMessages((prev) => [...prev, { role: "user", text: prompt }]);
    if (!textOverride) setInput("");
    setLoading(true);

    const res = await askCampusAI(prompt, { attendance, assignments, materials });
    setMessages((prev) => [...prev, { role: "assistant", text: res.text, mode: res.mode }]);
    if (voiceEnabled && "speechSynthesis" in window) {
      window.speechSynthesis.speak(new SpeechSynthesisUtterance(res.text.replace(/\*\*/g, "")));
    }
    setLoading(false);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] max-w-4xl mx-auto">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold flex items-center gap-2">
            <Bot className="text-indigo-400" /> AI Academic Assistant
          </h1>
          <p className="text-xs text-slate-400">
            Powered by Gemini API (Demo Mode active when no backend proxy is configured)
          </p>
        </div>
      </div>

      {/* Suggested Questions */}
      <div className="flex flex-wrap gap-2 mb-4">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => handleSend(s)}
            className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1.5 text-xs text-indigo-300 hover:bg-indigo-500/20 transition-colors"
          >
            <Sparkles size={12} /> {s}
          </button>
        ))}
      </div>

      {/* Chat History */}
      <div className="flex-1 overflow-y-auto glass-panel rounded-2xl p-5 space-y-4">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm whitespace-pre-line ${
                m.role === "user"
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-800/70 text-slate-100 border border-slate-700/60"
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="text-xs text-slate-400 animate-pulse">CampusConnect AI is thinking...</div>
        )}
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="mt-4 flex gap-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything about your courses, attendance, or notes..."
          className="flex-1 rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-sm outline-none focus:border-indigo-500"
        />
        <button
          type="button"
          onClick={startVoiceInput}
          title="Voice Input"
          className="rounded-xl border border-slate-700 bg-slate-900/70 px-3.5 py-3 text-slate-300 hover:text-white"
        >
          <Mic size={16} />
        </button>
        <button
          type="button"
          onClick={() => setVoiceEnabled((v) => !v)}
          title="Toggle Voice Output"
          className={`rounded-xl border px-3.5 py-3 ${
            voiceEnabled ? "border-indigo-500 bg-indigo-500/20 text-indigo-300" : "border-slate-700 bg-slate-900/70 text-slate-300"
          }`}
        >
          <Volume2 size={16} />
        </button>
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-5 py-3 text-sm font-medium text-white hover:opacity-95 disabled:opacity-50"
        >
          <Send size={16} />
        </button>
      </form>
    </div>
  );
}
