import { useState } from "react";
import { AlertTriangle, CheckCircle2, QrCode } from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";
import { useData } from "../context/DataContext";

export default function AttendancePage() {
  const { attendance, updateAttendance } = useData();
  const [qrSubjectId, setQrSubjectId] = useState(attendance[0]?.id || "att-1");

  const chartData = attendance.map((a) => ({
    name: a.code,
    percentage: Math.round((a.attended / a.total) * 100),
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">Smart Attendance System</h1>
          <p className="text-sm text-slate-400">
            Subject-wise attendance tracking with QR check-in and 75% threshold alerts.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={qrSubjectId}
            onChange={(e) => setQrSubjectId(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-xs outline-none"
          >
            {attendance.map((a) => (
              <option key={a.id} value={a.id}>{a.code}</option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => updateAttendance(qrSubjectId, 1, 1)}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-medium text-white hover:bg-indigo-500"
          >
            <QrCode size={14} /> QR Check-In
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {attendance.map((item) => {
          const pct = Math.round((item.attended / item.total) * 100);
          const isLow = pct < 75;
          return (
            <div key={item.id} className="glass-panel rounded-2xl p-5 space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-mono-code text-indigo-400">{item.code}</span>
                  <h3 className="font-semibold text-base">{item.subject}</h3>
                </div>
                {isLow ? (
                  <AlertTriangle size={18} className="text-rose-400" />
                ) : (
                  <CheckCircle2 size={18} className="text-emerald-400" />
                )}
              </div>

              <div className="flex items-baseline justify-between">
                <span className={`text-2xl font-bold ${isLow ? "text-rose-400" : "text-emerald-400"}`}>
                  {pct}%
                </span>
                <span className="text-xs text-slate-400">
                  {item.attended} / {item.total} classes
                </span>
              </div>

              <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                <div
                  className={`h-full rounded-full ${isLow ? "bg-rose-500" : "bg-emerald-500"}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
              {isLow && (
                <p className="text-xs text-rose-300">Below 75% requirement — attend upcoming classes.</p>
              )}
            </div>
          );
        })}
      </div>

      <div className="glass-panel rounded-2xl p-6">
        <h2 className="font-semibold text-base mb-4">Attendance Analytics (%)</h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} domain={[0, 100]} />
              <Tooltip />
              <Bar dataKey="percentage" fill="#6366f1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
