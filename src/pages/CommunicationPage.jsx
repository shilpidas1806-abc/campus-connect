import { useState } from "react";
import { MessageSquare, Send } from "lucide-react";
import { useData } from "../context/DataContext";
import { useAuth } from "../context/AuthContext";

export default function CommunicationPage() {
  const { messages, sendMessage } = useData();
  const { user } = useAuth();
  const [text, setText] = useState("");
  const [channel, setChannel] = useState("CS301 - DSA Forum");

  const handleSend = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    sendMessage({
      sender: user?.name || "User",
      role: user?.role || "student",
      channel,
      text,
    });
    setText("");
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">Student–Faculty Forum</h1>
          <p className="text-sm text-slate-400">Department discussions and academic doubt solving.</p>
        </div>
        <select
          value={channel}
          onChange={(e) => setChannel(e.target.value)}
          className="rounded-xl border border-slate-700 bg-slate-900/70 px-3.5 py-2 text-sm outline-none"
        >
          <option>CS301 - DSA Forum</option>
          <option>CS302 - OS Doubts</option>
          <option>General Campus</option>
        </select>
      </div>

      <div className="glass-panel rounded-2xl p-5 space-y-4 min-h-[340px]">
        {messages
          .filter((m) => m.channel === channel)
          .map((m) => (
            <div key={m.id} className="rounded-xl border border-slate-800/70 p-4">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                <span className="font-semibold text-indigo-300">
                  {m.sender} ({m.role})
                </span>
                <span>{m.time}</span>
              </div>
              <p className="text-sm text-slate-200">{m.text}</p>
            </div>
          ))}
      </div>

      <form onSubmit={handleSend} className="flex gap-3">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={`Message ${channel}...`}
          className="flex-1 rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-sm outline-none focus:border-indigo-500"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-medium text-white hover:bg-indigo-500"
        >
          <Send size={15} /> Send
        </button>
      </form>
    </div>
  );
}
