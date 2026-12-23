import { useState } from "react";
import { Send, Search, Paperclip, Smile, Trash2, CheckCheck, Circle } from "lucide-react";
import { useData } from "../context/DataContext";
import { useAuth } from "../context/AuthContext";

const CHANNELS = [
  "CS301 - DSA Forum",
  "IT 3rd Sem Group",
  "Faculty Doubt Desk",
  "General Campus",
];

const EMOJIS = ["👍", "🎉", "💡", "📚", "✅", "🙏"];

export default function CommunicationPage() {
  const { messages, sendMessage, deleteMessage } = useData();
  const { user } = useAuth();
  const [text, setText] = useState("");
  const [channel, setChannel] = useState(CHANNELS[0]);
  const [search, setSearch] = useState("");
  const [showEmoji, setShowEmoji] = useState(false);
  const [attachment, setAttachment] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setAttachment(reader.result);
    reader.readAsDataURL(file);
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!text.trim() && !attachment) return;
    sendMessage({
      sender: user?.name || "Shilpi Das",
      role: user?.role || "student",
      channel,
      text: text.trim(),
      attachment,
    });
    setText("");
    setAttachment("");
    setIsTyping(false);
    setShowEmoji(false);
  };

  const visibleMessages = messages.filter(
    (m) =>
      m.channel === channel &&
      (!search.trim() ||
        m.text?.toLowerCase().includes(search.toLowerCase()) ||
        m.sender?.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-5 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">Campus Communication</h1>
          <p className="text-sm text-slate-400 flex items-center gap-2">
            <Circle size={8} className="fill-emerald-400 text-emerald-400" />
            Real-time student &amp; faculty messaging
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search size={15} className="absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search messages..."
            className="w-full rounded-xl border border-slate-700/60 bg-slate-900/50 pl-9 pr-3 py-2 text-sm outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {/* Channel Tabs */}
      <div className="flex flex-wrap gap-2">
        {CHANNELS.map((ch) => {
          const count = messages.filter((m) => m.channel === ch).length;
          return (
            <button
              key={ch}
              type="button"
              onClick={() => setChannel(ch)}
              className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-colors ${
                channel === ch
                  ? "bg-blue-600 text-white"
                  : "glass-panel text-slate-400 hover:text-white"
              }`}
            >
              {ch} ({count})
            </button>
          );
        })}
      </div>

      {/* Messages */}
      <div className="glass-panel rounded-2xl p-5 space-y-3 min-h-[360px] max-h-[460px] overflow-y-auto">
        {visibleMessages.length === 0 ? (
          <p className="text-center text-sm text-slate-400 py-12">
            No messages in {channel} yet. Start the conversation!
          </p>
        ) : (
          visibleMessages.map((m) => {
            const canDelete =
              m.sender === user?.name || user?.role === "admin" || user?.role === "faculty";
            return (
              <div key={m.id} className="rounded-xl border border-slate-700/40 p-4 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-semibold text-cyan-400">
                    {m.sender} <span className="capitalize text-slate-400 font-normal">({m.role})</span>
                  </span>
                  <div className="flex items-center gap-2">
                    <span>{m.time}</span>
                    <CheckCheck size={14} className="text-blue-400" />
                    {canDelete && (
                      <button
                        type="button"
                        onClick={() => deleteMessage(m.id)}
                        title="Delete message"
                        className="text-slate-400 hover:text-rose-400"
                      >
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>
                </div>
                {m.text && <p className="text-sm">{m.text}</p>}
                {m.attachment && (
                  <img src={m.attachment} alt="Attachment" className="max-h-40 rounded-lg border border-slate-700/50" />
                )}
              </div>
            );
          })
        )}
        {isTyping && <p className="text-xs text-cyan-400 italic">Typing...</p>}
      </div>

      {/* Composer */}
      <form onSubmit={handleSend} className="space-y-2">
        {showEmoji && (
          <div className="flex gap-2">
            {EMOJIS.map((em) => (
              <button
                key={em}
                type="button"
                onClick={() => setText((prev) => prev + em)}
                className="rounded-lg border border-slate-700/60 px-2.5 py-1 text-base hover:bg-slate-800"
              >
                {em}
              </button>
            ))}
          </div>
        )}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowEmoji((s) => !s)}
            className="rounded-xl border border-slate-700/60 p-3 text-slate-400 hover:text-white"
            title="Emoji"
          >
            <Smile size={16} />
          </button>
          <label
            className="rounded-xl border border-slate-700/60 p-3 text-slate-400 hover:text-white cursor-pointer"
            title="Attach image"
          >
            <Paperclip size={16} />
            <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
          </label>
          <input
            type="text"
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setIsTyping(e.target.value.length > 0);
            }}
            placeholder={`Message ${channel}...`}
            className="flex-1 rounded-xl border border-slate-700/60 bg-slate-900/50 px-4 py-3 text-sm outline-none focus:border-blue-500"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-500"
          >
            <Send size={15} /> Send
          </button>
        </div>
      </form>
    </div>
  );
}
