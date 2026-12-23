import { Clock, Calendar } from "lucide-react";
import { useData } from "../context/DataContext";

export default function TimetablePage() {
  const { timetable, exams } = useData();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold">Timetable &amp; Exam Schedule</h1>
        <p className="text-sm text-slate-400">Weekly class schedule and upcoming examination dates.</p>
      </div>

      <div className="glass-panel rounded-2xl p-6">
        <h2 className="font-semibold text-base mb-4 flex items-center gap-2">
          <Clock size={18} className="text-indigo-400" /> Weekly Class Timetable
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-800 text-xs uppercase text-slate-400">
              <tr>
                <th className="py-3 pr-4">Day</th>
                <th className="py-3 pr-4">Time</th>
                <th className="py-3 pr-4">Subject</th>
                <th className="py-3 pr-4">Room</th>
                <th className="py-3">Faculty</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {timetable.map((row, idx) => (
                <tr key={idx}>
                  <td className="py-3 pr-4 font-medium">{row.day}</td>
                  <td className="py-3 pr-4 text-slate-400">{row.time}</td>
                  <td className="py-3 pr-4">{row.subject}</td>
                  <td className="py-3 pr-4 text-indigo-400">{row.room}</td>
                  <td className="py-3 text-slate-400">{row.faculty}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="glass-panel rounded-2xl p-6">
        <h2 className="font-semibold text-base mb-4 flex items-center gap-2">
          <Calendar size={18} className="text-purple-400" /> Examination Schedule
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {exams.map((ex) => (
            <div key={ex.id} className="rounded-xl border border-slate-800/70 p-4">
              <p className="text-xs text-purple-300 font-medium">{ex.date} • {ex.time}</p>
              <h3 className="font-semibold text-sm mt-1">{ex.subject}</h3>
              <p className="text-xs text-slate-400 mt-1">Venue: {ex.hall}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
