import { useState } from "react";
import { BookMarked, Briefcase, CreditCard, MessageSquareWarning, Search } from "lucide-react";
import { useData } from "../context/DataContext";

export default function CampusServicesPage() {
  const { books, toggleBookBorrow, placements, applyPlacement, fees, payFee, grievances, submitGrievance } =
    useData();
  const [tab, setTab] = useState("library");
  const [bookSearch, setBookSearch] = useState("");
  const [grvSubject, setGrvSubject] = useState("");
  const [grvCategory, setGrvCategory] = useState("Academic");

  const filteredBooks = books.filter(
    (b) =>
      b.title.toLowerCase().includes(bookSearch.toLowerCase()) ||
      b.author.toLowerCase().includes(bookSearch.toLowerCase())
  );

  const handleGrievance = (e) => {
    e.preventDefault();
    if (!grvSubject.trim()) return;
    submitGrievance({ subject: grvSubject, category: grvCategory });
    setGrvSubject("");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">Campus Services</h1>
          <p className="text-sm text-slate-400">
            Digital Library, Placements, Fee Payments, and Student Grievance Portal.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            { id: "library", label: "Digital Library", icon: BookMarked },
            { id: "placements", label: "Placements", icon: Briefcase },
            { id: "fees", label: "Fees & History", icon: CreditCard },
            { id: "grievance", label: "Grievance", icon: MessageSquareWarning },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium ${
                  tab === t.id
                    ? "bg-indigo-600 text-white"
                    : "border border-slate-700 text-slate-300 hover:bg-slate-800"
                }`}
              >
                <Icon size={14} /> {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {tab === "library" && (
        <div className="space-y-4">
          <div className="relative max-w-sm">
            <Search size={15} className="absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              value={bookSearch}
              onChange={(e) => setBookSearch(e.target.value)}
              placeholder="Search books..."
              className="w-full rounded-xl border border-slate-700 bg-slate-900/70 pl-9 pr-3 py-2 text-sm outline-none"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredBooks.map((b) => (
              <div key={b.id} className="glass-panel rounded-2xl p-5 flex items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] text-indigo-400">{b.category}</span>
                  <h3 className="font-semibold text-sm">{b.title}</h3>
                  <p className="text-xs text-slate-400">{b.author}</p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleBookBorrow(b.id)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-medium ${
                    b.available
                      ? "bg-indigo-600 text-white hover:bg-indigo-500"
                      : "border border-slate-700 text-slate-300"
                  }`}
                >
                  {b.available ? "Borrow" : "Return"}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "placements" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {placements.map((p) => (
            <div key={p.id} className="glass-panel rounded-2xl p-5 space-y-3">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold">{p.company}</h3>
                <span className="text-xs text-indigo-300">{p.package}</span>
              </div>
              <p className="text-sm text-slate-300">{p.role}</p>
              <p className="text-xs text-slate-400">Deadline: {p.deadline}</p>
              <button
                type="button"
                disabled={p.status === "Applied"}
                onClick={() => applyPlacement(p.id)}
                className="w-full rounded-xl bg-indigo-600 py-2 text-xs font-medium text-white disabled:bg-emerald-600/30 disabled:text-emerald-300"
              >
                {p.status === "Applied" ? "Applied" : "Apply Now"}
              </button>
            </div>
          ))}
        </div>
      )}

      {tab === "fees" && (
        <div className="space-y-3">
          {fees.map((f) => (
            <div key={f.id} className="glass-panel rounded-2xl p-5 flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-sm">{f.title}</h3>
                <p className="text-xs text-slate-400">Due: {f.dueDate} • ₹{f.amount.toLocaleString()}</p>
              </div>
              {f.status === "Paid" ? (
                <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs text-emerald-300">Paid</span>
              ) : (
                <button
                  type="button"
                  onClick={() => payFee(f.id)}
                  className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-medium text-white hover:bg-indigo-500"
                >
                  Pay Now
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {tab === "grievance" && (
        <div className="space-y-5">
          <form onSubmit={handleGrievance} className="glass-panel rounded-2xl p-5 flex flex-wrap gap-3">
            <input
              type="text"
              required
              value={grvSubject}
              onChange={(e) => setGrvSubject(e.target.value)}
              placeholder="Describe your grievance..."
              className="flex-1 min-w-[200px] rounded-xl border border-slate-700 bg-slate-900/70 px-3.5 py-2 text-sm outline-none"
            />
            <select
              value={grvCategory}
              onChange={(e) => setGrvCategory(e.target.value)}
              className="rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm outline-none"
            >
              <option>Academic</option>
              <option>Infrastructure</option>
              <option>Hostel / Transport</option>
            </select>
            <button
              type="submit"
              className="rounded-xl bg-indigo-600 px-5 py-2 text-sm font-medium text-white hover:bg-indigo-500"
            >
              Submit
            </button>
          </form>

          <div className="space-y-3">
            {grievances.map((g) => (
              <div key={g.id} className="glass-panel rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-sm">{g.subject}</h3>
                  <p className="text-xs text-slate-400">{g.category} • {g.date}</p>
                </div>
                <span className="rounded-full bg-amber-500/15 px-3 py-1 text-xs text-amber-300">{g.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
