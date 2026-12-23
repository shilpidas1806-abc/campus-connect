import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { Sparkles } from "lucide-react";
import { useData } from "../context/DataContext";

const PERFORMANCE_DATA = [
  { sem: "Sem 1", gpa: 8.1 },
  { sem: "Sem 2", gpa: 8.4 },
  { sem: "Sem 3", gpa: 8.6 },
  { sem: "Sem 4", gpa: 8.7 },
  { sem: "Sem 5", gpa: 8.9 },
];

export default function AnalyticsPage() {
  const { attendance } = useData();
  const lowSubjects = attendance.filter((a) => (a.attended / a.total) * 100 < 75);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold">Academic Analytics &amp; AI Insights</h1>
        <p className="text-sm text-slate-400">
          Explainable performance trends and personalized study recommendations.
        </p>
      </div>

      <div className="glass-panel rounded-2xl p-6">
        <h2 className="font-semibold text-base mb-4">Semester GPA Progression</h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={PERFORMANCE_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="sem" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} domain={[7, 10]} />
              <Tooltip />
              <Line type="monotone" dataKey="gpa" stroke="#a855f7" strokeWidth={2.5} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-panel rounded-2xl p-6 space-y-3">
        <h2 className="font-semibold text-base flex items-center gap-2">
          <Sparkles size={18} className="text-indigo-400" /> Explainable AI Recommendations
        </h2>
        <p className="text-sm text-slate-300">
          {lowSubjects.length > 0
            ? `Priority Action: Your attendance in ${lowSubjects[0].subject} is below 75%. Attending the next 4 lectures will restore compliance.`
            : "Great consistency! Your attendance is above 75% across all subjects."}
        </p>
        <p className="text-xs text-slate-400">
          Note: AI insights are advisory only and do not make automated academic decisions.
        </p>
      </div>
    </div>
  );
}
