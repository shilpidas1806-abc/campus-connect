import { useMemo, useState } from "react";
import { Search, Sparkles, ShieldCheck, CheckCircle2, XCircle, PlusCircle } from "lucide-react";
import { useData } from "../context/DataContext";
import { useAuth } from "../context/AuthContext";
import { findPotentialMatches } from "../services/lostFoundAI";

const CATEGORIES = [
  "College ID cards",
  "Books",
  "Bags",
  "Wallets",
  "Electronic devices",
  "Stationery",
  "Clothing",
  "Other belongings",
];

export default function LostAndFoundPage() {
  const { user } = useAuth();
  const { lostItems, foundItems, claims, reportLostItem, reportFoundItem, submitClaim, resolveClaim } =
    useData();

  const [tab, setTab] = useState("matches");
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("All");
  const [claimTarget, setClaimTarget] = useState(null);
  const [claimProof, setClaimProof] = useState("");

  const [form, setForm] = useState({
    name: "",
    category: "Bags",
    colour: "",
    location: "",
    date: new Date().toISOString().slice(0, 10),
    description: "",
    identifyingInfo: "",
    image: "",
  });

  const matches = useMemo(() => findPotentialMatches(lostItems, foundItems), [lostItems, foundItems]);
  const isStaff = user?.role === "faculty" || user?.role === "admin";

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setForm((prev) => ({ ...prev, image: reader.result }));
    reader.readAsDataURL(file);
  };

  const handleReportSubmit = (e, type) => {
    e.preventDefault();
    const payload = { ...form, reportedBy: user?.name || "Student" };
    if (type === "lost") reportLostItem(payload);
    else reportFoundItem(payload);
    setForm({
      name: "",
      category: "Bags",
      colour: "",
      location: "",
      date: new Date().toISOString().slice(0, 10),
      description: "",
      identifyingInfo: "",
      image: "",
    });
    setTab("matches");
  };

  const handleClaimSubmit = (e) => {
    e.preventDefault();
    if (!claimTarget || !claimProof.trim()) return;
    submitClaim({
      lostId: claimTarget.lost?.id,
      foundId: claimTarget.found?.id || claimTarget.id,
      itemName: claimTarget.found?.name || claimTarget.name,
      claimant: user?.name || "Student",
      proof: claimProof,
    });
    setClaimTarget(null);
    setClaimProof("");
    setTab("claims");
  };

  const allOpenItems = [
    ...lostItems.map((i) => ({ ...i, kind: "Lost" })),
    ...foundItems.map((i) => ({ ...i, kind: "Found" })),
  ].filter(
    (i) =>
      i.status !== "Resolved" &&
      (catFilter === "All" || i.category === catFilter) &&
      (i.name.toLowerCase().includes(search.toLowerCase()) ||
        i.description.toLowerCase().includes(search.toLowerCase()))
  );

  const resolvedItems = [
    ...lostItems.filter((i) => i.status === "Resolved").map((i) => ({ ...i, kind: "Lost" })),
    ...foundItems.filter((i) => i.status === "Resolved").map((i) => ({ ...i, kind: "Found" })),
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">
            AI Smart Lost &amp; Found
          </h1>
          <p className="text-sm text-slate-400">
            Intelligent campus item matching with secure staff-verified claims.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            { id: "matches", label: `AI Matches (${matches.length})` },
            { id: "browse", label: "Browse All" },
            { id: "report-lost", label: "Report Lost" },
            { id: "report-found", label: "Report Found" },
            { id: "claims", label: `Claims (${claims.length})` },
            { id: "resolved", label: `Resolved (${resolvedItems.length})` },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-medium ${
                tab === t.id
                  ? "bg-indigo-600 text-white"
                  : "border border-slate-700 text-slate-300 hover:bg-slate-800"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* AI Suggested Matches */}
      {tab === "matches" && (
        <div className="space-y-4">
          {matches.length === 0 ? (
            <div className="glass-panel rounded-2xl p-8 text-center text-sm text-slate-400">
              No strong AI matches detected yet. Report a lost or found item to run matching.
            </div>
          ) : (
            matches.map((m) => (
              <div key={m.id} className="glass-panel rounded-2xl p-6 space-y-4 border-indigo-500/30">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-semibold text-indigo-300">
                    <Sparkles size={13} /> AI Match Confidence: {m.confidence}%
                  </span>
                  <span className="text-xs text-slate-400">
                    Recommended Match • Requires Staff Verification
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-slate-800 p-4">
                    <span className="text-[10px] uppercase text-rose-400 font-semibold">Lost Report</span>
                    <h3 className="font-semibold text-sm mt-1">{m.lost.name}</h3>
                    <p className="text-xs text-slate-400 mt-1">
                      {m.lost.category} • {m.lost.colour} • {m.lost.location}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-800 p-4">
                    <span className="text-[10px] uppercase text-emerald-400 font-semibold">Found Report</span>
                    <h3 className="font-semibold text-sm mt-1">{m.found.name}</h3>
                    <p className="text-xs text-slate-400 mt-1">
                      {m.found.category} • {m.found.colour} • {m.found.location}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {m.reasons.map((r, idx) => (
                      <span key={idx} className="rounded-lg bg-slate-800/80 px-2.5 py-1 text-[11px] text-slate-300">
                        {r}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setClaimTarget(m)}
                    className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-medium text-white hover:bg-indigo-500"
                  >
                    Submit Claim Request
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Browse All Items */}
      {tab === "browse" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search size={15} className="absolute left-3 top-3 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search lost or found items..."
                className="w-full rounded-xl border border-slate-700 bg-slate-900/70 pl-9 pr-3 py-2 text-sm outline-none"
              />
            </div>
            <select
              value={catFilter}
              onChange={(e) => setCatFilter(e.target.value)}
              className="rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm outline-none"
            >
              <option value="All">All Categories</option>
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {allOpenItems.map((item) => (
              <div key={item.id} className="glass-panel rounded-2xl p-5 space-y-3">
                {item.image && (
                  <img src={item.image} alt={item.name} className="h-36 w-full object-cover rounded-xl" />
                )}
                <div className="flex justify-between items-center">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase ${
                      item.kind === "Lost"
                        ? "bg-rose-500/15 text-rose-300"
                        : "bg-emerald-500/15 text-emerald-300"
                    }`}
                  >
                    {item.kind}
                  </span>
                  <span className="text-xs text-slate-400">{item.date}</span>
                </div>
                <h3 className="font-semibold text-base">{item.name}</h3>
                <p className="text-xs text-slate-400">
                  {item.category} • {item.colour} • {item.location}
                </p>
                <p className="text-xs text-slate-300">
                  {item.category === "College ID cards"
                    ? "Sensitive ID details hidden. Contact college administration for verification."
                    : item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Report Lost / Found Form */}
      {(tab === "report-lost" || tab === "report-found") && (
        <form
          onSubmit={(e) => handleReportSubmit(e, tab === "report-lost" ? "lost" : "found")}
          className="glass-panel rounded-2xl p-6 max-w-2xl space-y-4"
        >
          <h2 className="font-semibold text-lg flex items-center gap-2">
            <PlusCircle size={18} className="text-indigo-400" />
            {tab === "report-lost" ? "Report Lost Item" : "Report Found Item"}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Item Name (e.g. Black Backpack)"
              className="rounded-xl border border-slate-700 bg-slate-900/70 px-3.5 py-2.5 text-sm outline-none"
            />
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="rounded-xl border border-slate-700 bg-slate-900/70 px-3.5 py-2.5 text-sm outline-none"
            >
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <input
              type="text"
              required
              value={form.colour}
              onChange={(e) => setForm({ ...form, colour: e.target.value })}
              placeholder="Colour"
              className="rounded-xl border border-slate-700 bg-slate-900/70 px-3.5 py-2.5 text-sm outline-none"
            />
            <input
              type="text"
              required
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              placeholder="Location (e.g. Block B Cafeteria)"
              className="rounded-xl border border-slate-700 bg-slate-900/70 px-3.5 py-2.5 text-sm outline-none"
            />
            <input
              type="date"
              required
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="rounded-xl border border-slate-700 bg-slate-900/70 px-3.5 py-2.5 text-sm outline-none"
            />
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-xs text-slate-300"
            />
          </div>

          <textarea
            rows={3}
            required
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Item description..."
            className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-3.5 py-2.5 text-sm outline-none"
          />

          {tab === "report-lost" && (
            <input
              type="text"
              value={form.identifyingInfo}
              onChange={(e) => setForm({ ...form, identifyingInfo: e.target.value })}
              placeholder="Private identifying details (visible only to staff)"
              className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-3.5 py-2.5 text-sm outline-none"
            />
          )}

          <button
            type="submit"
            className="rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-indigo-500"
          >
            Submit Report
          </button>
        </form>
      )}

      {/* Claims & Staff Verification */}
      {tab === "claims" && (
        <div className="space-y-3">
          {claims.length === 0 ? (
            <div className="glass-panel rounded-2xl p-8 text-center text-sm text-slate-400">
              No claim requests submitted yet.
            </div>
          ) : (
            claims.map((c) => (
              <div key={c.id} className="glass-panel rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-semibold text-sm">{c.itemName}</h3>
                  <p className="text-xs text-slate-400">
                    Claimant: {c.claimant} • {c.date} • Status: <strong className="text-indigo-300">{c.status}</strong>
                  </p>
                  {isStaff && <p className="text-xs text-slate-300 mt-1">Private Proof: {c.proof}</p>}
                </div>
                {isStaff && c.status === "Pending Verification" && (
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => resolveClaim(c.id, "Approved")}
                      className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs text-white"
                    >
                      <CheckCircle2 size={13} /> Approve Return
                    </button>
                    <button
                      type="button"
                      onClick={() => resolveClaim(c.id, "Rejected")}
                      className="inline-flex items-center gap-1 rounded-xl bg-rose-600 px-3 py-1.5 text-xs text-white"
                    >
                      <XCircle size={13} /> Reject
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {/* Resolved Items */}
      {tab === "resolved" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {resolvedItems.map((item) => (
            <div key={item.id} className="glass-panel rounded-2xl p-5 flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-sm">{item.name}</h3>
                <p className="text-xs text-slate-400">{item.category} • {item.location}</p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-3 py-1 text-xs text-emerald-300">
                <ShieldCheck size={13} /> Returned
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Claim Modal */}
      {claimTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
          <form onSubmit={handleClaimSubmit} className="glass-panel rounded-2xl p-6 max-w-md w-full space-y-4">
            <h3 className="font-semibold text-base">Submit Ownership Claim</h3>
            <p className="text-xs text-slate-400">
              Provide private identifying details (only visible to authorized faculty/admin staff).
            </p>
            <textarea
              rows={3}
              required
              value={claimProof}
              onChange={(e) => setClaimProof(e.target.value)}
              placeholder="Describe unique marks, contents, or serial number..."
              className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-2.5 text-sm outline-none"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setClaimTarget(null)}
                className="rounded-xl border border-slate-700 px-4 py-2 text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-medium text-white"
              >
                Submit Claim
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
