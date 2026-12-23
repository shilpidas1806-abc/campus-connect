import { useState } from "react";
import { BookOpen, Search, Sparkles } from "lucide-react";
import { useData } from "../context/DataContext";
import { useAuth } from "../context/AuthContext";

export default function MaterialsPage() {
  const { materials, addMaterial } = useData();
  const { user } = useAuth();
  const [search, setSearch] = useState("");
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");

  const filtered = materials.filter(
    (m) =>
      m.title.toLowerCase().includes(search.toLowerCase()) ||
      m.subject.toLowerCase().includes(search.toLowerCase())
  );

  const handleUpload = (e) => {
    e.preventDefault();
    if (!title.trim() || !subject.trim()) return;
    addMaterial({
      title,
      subject,
      uploadedBy: user?.name || "Faculty",
      type: "PDF",
      summary: "Uploaded study resource ready for AI summarization.",
    });
    setTitle("");
    setSubject("");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">Study Materials &amp; Notes</h1>
          <p className="text-sm text-slate-400">Course notes with AI-generated quick summaries.</p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search size={15} className="absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notes..."
            className="w-full rounded-xl border border-slate-700 bg-slate-900/70 pl-9 pr-3 py-2 text-sm outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      {(user?.role === "faculty" || user?.role === "admin") && (
        <form onSubmit={handleUpload} className="glass-panel rounded-2xl p-5 flex flex-wrap gap-3">
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Note Title"
            className="flex-1 min-w-[180px] rounded-xl border border-slate-700 bg-slate-900/70 px-3.5 py-2 text-sm outline-none"
          />
          <input
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Subject"
            className="flex-1 min-w-[160px] rounded-xl border border-slate-700 bg-slate-900/70 px-3.5 py-2 text-sm outline-none"
          />
          <button
            type="submit"
            className="rounded-xl bg-indigo-600 px-5 py-2 text-sm font-medium text-white hover:bg-indigo-500"
          >
            Upload Material
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((m) => (
          <div key={m.id} className="glass-panel rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-indigo-500/15 px-2.5 py-0.5 text-[11px] font-medium text-indigo-300">
                {m.type}
              </span>
              <span className="text-xs text-slate-400">{m.date}</span>
            </div>
            <h3 className="font-semibold text-base flex items-start gap-2">
              <BookOpen size={17} className="text-indigo-400 shrink-0 mt-0.5" />
              {m.title}
            </h3>
            <p className="text-xs text-slate-400">
              {m.subject} • By {m.uploadedBy}
            </p>
            <div className="rounded-xl bg-slate-900/60 border border-slate-800 p-3 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1 text-purple-300 font-medium mb-1">
                <Sparkles size={12} /> AI Summary:
              </span>
              <p>{m.summary}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
