import { useState } from "react";
import { Link } from "react-router-dom";
import { CalendarCheck, FileText, BookOpen, Bell, Bot, ArrowRight, CreditCard, Calculator } from "lucide-react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from "recharts";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";

const PROGRESS_DATA = [
  { month: "Aug", score: 78 },
  { month: "Sep", score: 82 },
  { month: "Oct", score: 85 },
  { month: "Nov", score: 84 },
  { month: "Dec", score: 90 },
];

export default function StudentDashboard() {
  const { user } = useAuth();
  const { attendance, assignments, announcements, exams } = useData();

  const totalAttended = attendance.reduce((s, a) => s + a.attended, 0);
  const totalClasses = attendance.reduce((s, a) => s + a.total, 0);
  const overallPct = totalClasses ? Math.round((totalAttended / totalClasses) * 100) : 0;
  const pendingCount = assignments.filter((a) => a.status === "Pending").length;
  const [sgpaInputs, setSgpaInputs] = useState([8.8, 9.0, 8.9]);
  const calculatedCgpa = (sgpaInputs.reduce((a, b) => a + Number(b || 0), 0) / sgpaInputs.length).toFixed(2);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">
            Welcome back, {user?.name}
          </h1>
          <p className="text-sm text-slate-400">
            {user?.course || "B.Tech"} {user?.department} • {user?.year || "2nd Year"} ({user?.semester || "3rd Semester"}) • {user?.college || "Techno International New Town"}
          </p>
        </div>
        <Link
          to="/ai-assistant"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-indigo-500/20"
        >
          <Bot size={16} /> Ask AI Assistant
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-panel rounded-2xl p-5">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Overall Attendance</span>
            <CalendarCheck size={16} className="text-indigo-400" />
          </div>
          <p className="mt-2 text-2xl font-bold">{overallPct}%</p>
          <p className="text-xs text-slate-400 mt-1">{totalAttended}/{totalClasses} classes</p>
        </div>

        <div className="glass-panel rounded-2xl p-5">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Pending Assignments</span>
            <FileText size={16} className="text-amber-400" />
          </div>
          <p className="mt-2 text-2xl font-bold">{pendingCount}</p>
          <Link to="/assignments" className="text-xs text-indigo-400 mt-1 inline-flex items-center gap-1">
            View tasks <ArrowRight size={12} />
          </Link>
        </div>

        <div className="glass-panel rounded-2xl p-5">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Upcoming Exams</span>
            <BookOpen size={16} className="text-purple-400" />
          </div>
          <p className="mt-2 text-2xl font-bold">{exams.length}</p>
          <Link to="/timetable" className="text-xs text-indigo-400 mt-1 inline-flex items-center gap-1">
            Exam schedule <ArrowRight size={12} />
          </Link>
        </div>

        <div className="glass-panel rounded-2xl p-5">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Announcements</span>
            <Bell size={16} className="text-emerald-400" />
          </div>
          <p className="mt-2 text-2xl font-bold">{announcements.length}</p>
          <p className="text-xs text-slate-400 mt-1">Latest campus updates</p>
        </div>
      </div>

      {/* Chart + Announcements */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel rounded-2xl p-6">
          <h2 className="font-semibold text-base mb-4">Academic Progress Trend</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={PROGRESS_DATA}>
                <defs>
                  <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.45} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} domain={[60, 100]} />
                <Tooltip />
                <Area type="monotone" dataKey="score" stroke="#6366f1" fill="url(#scoreGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-6 space-y-4">
          <h2 className="font-semibold text-base flex items-center gap-2">
            <CreditCard size={17} className="text-indigo-400" /> Digital Student ID Card
          </h2>
          <div className="rounded-2xl bg-gradient-to-br from-indigo-600/30 via-purple-600/20 to-slate-900 border border-indigo-500/30 p-4 space-y-2">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-full bg-indigo-500/30 border border-indigo-400/50 flex items-center justify-center font-bold text-indigo-200">
                {user?.initials || "AL"}
              </div>
              <div>
                <p className="font-semibold text-sm text-white">{user?.name}</p>
                <p className="text-[11px] text-indigo-300">{user?.course || "B.Tech"} • {user?.department}</p>
              </div>
            </div>
            <p className="text-[11px] text-slate-300 pt-1">{user?.college || "Techno International New Town"}</p>
            <p className="text-[10px] text-slate-400">{user?.university || "Maulana Abul Kalam Azad University of Technology (MAKAUT)"}</p>
            <div className="flex justify-between text-[10px] text-slate-400 pt-1 border-t border-white/10">
              <span>{user?.year || "2nd Year"} • {user?.semester || "3rd Semester"}</span>
              <span>{user?.location || "West Bengal, India"}</span>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-800/60">
            <h3 className="text-xs font-semibold flex items-center gap-1.5 mb-2">
              <Calculator size={14} className="text-purple-400" /> SGPA / CGPA Calculator
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {sgpaInputs.map((val, i) => (
                <input
                  key={i}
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
                  className="rounded-lg border border-slate-700 bg-slate-900/70 px-2 py-1 text-xs text-center outline-none"
                />
              ))}
            </div>
            <p className="text-xs text-indigo-300 mt-2">Estimated CGPA: <strong>{calculatedCgpa}</strong></p>
          </div>
        </div>
      </div>
    </div>
  );
}
