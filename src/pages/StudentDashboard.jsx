import { useState } from "react";
import { Link } from "react-router-dom";
import { X, CheckCircle2, AlertTriangle } from "lucide-react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import { getInitials } from "../components/AppLayout";

const PROGRESS_DATA = [
  { month: "Aug", score: 78 },
  { month: "Sep", score: 82 },
  { month: "Oct", score: 85 },
  { month: "Nov", score: 84 },
  { month: "Dec", score: 90 },
];

const CA_PCA_MARKS = [
  { subject: "Data Structures & Algorithms", ca: "23/25", pca: "38/40" },
  { subject: "Operating Systems", ca: "21/25", pca: "35/40" },
  { subject: "Database Management Systems", ca: "24/25", pca: "37/40" },
  { subject: "Computer Networks", ca: "19/25", pca: "32/40" },
];

function getGreeting() {
  const hr = new Date().getHours();
  if (hr < 12) return "Good morning";
  if (hr < 17) return "Good afternoon";
  return "Good evening";
}

export default function StudentDashboard() {
  const { user } = useAuth();
  const { attendance, assignments, exams } = useData();
  const [idModalOpen, setIdModalOpen] = useState(false);
  const [sgpaInputs, setSgpaInputs] = useState([8.8, 9.0, 8.9]);

  const totalAttended = attendance.reduce((s, a) => s + a.attended, 0);
  const totalClasses = attendance.reduce((s, a) => s + a.total, 0);
  const overallPct = totalClasses ? Math.round((totalAttended / totalClasses) * 100) : 0;
  const below75Count = attendance.filter((a) => (a.attended / a.total) * 100 < 75).length;

  const pendingAssignments = assignments.filter((a) => a.status === "Pending");
  const firstName = (user?.name || "Student").split(" ")[0];
  const initials = getInitials(user?.name);
  const todayStr = new Date().toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const calculatedCgpa = (
    sgpaInputs.reduce((a, b) => a + Number(b || 0), 0) / sgpaInputs.length
  ).toFixed(2);

  const latestScore = PROGRESS_DATA[PROGRESS_DATA.length - 1].score;
  const prevScore = PROGRESS_DATA[PROGRESS_DATA.length - 2].score;
  const deltaScore = latestScore - prevScore;

  return (
    <div className="space-y-5">
      {/* 2. Greeting & One-line Context */}
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-white">
          {getGreeting()}, {firstName}
        </h1>
        <p className="mt-1 text-xs text-[#94A3B8]">
          {todayStr} • {user?.year || "2nd Year"} | {user?.semester || "3rd Semester"} •{" "}
          {user?.department || "Information Technology"}
        </p>
      </div>

      {/* 3. Compact Profile Strip (opens full ID card on click) */}
      <button
        type="button"
        onClick={() => setIdModalOpen(true)}
        className="w-full text-left rounded-2xl border border-[#263247] bg-[#111827] px-4 py-3 flex items-center justify-between gap-4 hover:border-[#8AB4F8]/50 transition-colors"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-sm font-semibold text-white">
            {initials}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-white truncate">{user?.name}</p>
            <p className="text-xs text-[#94A3B8] truncate">
              {user?.college || "Techno International New Town"} • {user?.course || "B.Tech"}{" "}
              {user?.department || "Information Technology"}
            </p>
          </div>
        </div>
        <span className="shrink-0 text-xs font-medium text-[#8AB4F8]">View ID Card</span>
      </button>

      {/* 4. Status Banner */}
      <div className="rounded-2xl border border-[#263247] bg-[#111827] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        {pendingAssignments.length === 0 && exams.length === 0 ? (
          <div className="flex items-center gap-2 text-xs text-[#34D399]">
            <CheckCircle2 size={15} />
            <span>You&apos;re all caught up</span>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-4 text-xs text-[#94A3B8]">
            <span className="inline-flex items-center gap-1.5 text-amber-300">
              <AlertTriangle size={14} />
              {pendingAssignments.length} pending assignment{pendingAssignments.length !== 1 ? "s" : ""}
            </span>
            <span>•</span>
            <span>
              {exams.length} upcoming exam{exams.length !== 1 ? "s" : ""}
            </span>
          </div>
        )}
        <div className="flex items-center gap-4 text-xs">
          <Link to="/assignments" className="text-[#8AB4F8] hover:underline">
            Assignments
          </Link>
          <Link to="/timetable" className="text-[#8AB4F8] hover:underline">
            Exams
          </Link>
        </div>
      </div>

      {/* 5. "This semester" Section with Blue Border */}
      <section className="rounded-2xl border border-[#2563EB]/70 bg-[#111827] p-5 space-y-5">
        <h2 className="text-sm font-semibold text-white">This semester</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Attendance */}
          <div className="space-y-3">
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-bold text-white">{overallPct}%</span>
              <span className="text-xs text-[#94A3B8]">
                {totalAttended} of {totalClasses} classes
              </span>
            </div>

            {/* Progress bar with 75% marker */}
            <div className="relative h-2.5 w-full rounded-full bg-[#070B16] overflow-hidden">
              <div
                className={`h-full rounded-full ${
                  overallPct >= 75 ? "bg-[#34D399]" : "bg-amber-400"
                }`}
                style={{ width: `${overallPct}%` }}
              />
              <div
                title="75% minimum requirement"
                className="absolute top-0 bottom-0 left-[75%] w-0.5 bg-white/80"
              />
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className={below75Count > 0 ? "text-amber-300" : "text-[#34D399]"}>
                {below75Count > 0
                  ? `${below75Count} subject${below75Count > 1 ? "s" : ""} below 75%`
                  : "All subjects above 75%"}
              </span>
              <Link to="/attendance" className="text-[#8AB4F8] hover:underline">
                Attendance →
              </Link>
            </div>
          </div>

          {/* CA & PCA Marks */}
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#94A3B8]">CA &amp; PCA Marks</p>
            <div className="divide-y divide-[#263247] text-xs">
              {CA_PCA_MARKS.map((m) => (
                <div key={m.subject} className="py-1.5 flex items-center justify-between gap-2">
                  <span className="text-white truncate">{m.subject}</span>
                  <span className="shrink-0 text-[#94A3B8]">
                    CA <strong className="text-white">{m.ca}</strong> • PCA{" "}
                    <strong className="text-white">{m.pca}</strong>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Two Columns: Progress Chart & SGPA/CGPA Calculator */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Compact Chart */}
        <div className="rounded-2xl border border-[#263247] bg-[#111827] p-5">
          <div className="flex items-baseline justify-between mb-3">
            <div>
              <h2 className="text-sm font-semibold text-white">Academic Score (%)</h2>
              <p className="text-xs text-[#94A3B8]">Monthly assessment average</p>
            </div>
            <div className="text-right">
              <span className="text-lg font-bold text-white">{latestScore}%</span>
              <span className="ml-2 text-xs text-[#34D399]">
                {deltaScore >= 0 ? `+${deltaScore}%` : `${deltaScore}%`}
              </span>
            </div>
          </div>

          <div className="h-[140px] sm:h-[160px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={PROGRESS_DATA} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
                <CartesianGrid stroke="#263247" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94A3B8" fontSize={11} domain={[60, 100]} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#070B16",
                    border: "1px solid #263247",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Area type="monotone" dataKey="score" stroke="#8AB4F8" fill="#2563EB" fillOpacity={0.18} strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* SGPA / CGPA Calculator */}
        <div className="rounded-2xl border border-[#263247] bg-[#111827] p-5 flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-semibold text-white">SGPA / CGPA Calculator</h2>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              Enter semester SGPAs to estimate your cumulative CGPA
            </p>
            <div className="grid grid-cols-3 gap-3 mt-4">
              {sgpaInputs.map((val, i) => (
                <div key={i}>
                  <label className="block text-[11px] text-[#94A3B8] mb-1">Sem {i + 1}</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="10"
                    value={val}
                    onChange={(e) => {
                      const next = [...sgpaInputs];
                      next[i] = e.target.value;
                      setSgpaInputs(next);
                    }}
                    className="w-full rounded-xl border border-[#263247] bg-[#070B16] px-3 py-2 text-sm text-white text-center outline-none focus:border-[#8AB4F8]"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#263247] flex items-center justify-between">
            <span className="text-xs text-[#94A3B8]">Estimated CGPA</span>
            <span className="text-xl font-bold text-[#34D399]">{calculatedCgpa}</span>
          </div>
        </div>
      </div>

      {/* Full Digital Student ID Card Modal */}
      {idModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
          <div className="w-full max-w-sm rounded-2xl border border-[#263247] bg-[#111827] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white">Digital Student ID Card</h3>
              <button
                type="button"
                onClick={() => setIdModalOpen(false)}
                className="text-[#94A3B8] hover:text-white"
              >
                <X size={16} />
              </button>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#2563EB] text-base font-bold text-white">
                {initials}
              </div>
              <div>
                <p className="font-semibold text-white">{user?.name}</p>
                <p className="text-xs text-[#8AB4F8]">
                  {user?.course || "B.Tech"} • {user?.department || "Information Technology"}
                </p>
              </div>
            </div>
            <div className="space-y-1 text-xs text-[#94A3B8] border-t border-[#263247] pt-3">
              <p>College: {user?.college || "Techno International New Town"}</p>
              <p>University: {user?.university || "MAKAUT"}</p>
              <p>
                Term: {user?.year || "2nd Year"} ({user?.semester || "3rd Semester"})
              </p>
              <p>Location: {user?.location || "West Bengal, India"}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
