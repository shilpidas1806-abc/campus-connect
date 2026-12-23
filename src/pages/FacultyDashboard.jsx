import { useState } from "react";
import { Users, FilePlus, Megaphone, CalendarCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";

export default function FacultyDashboard() {
  const { user } = useAuth();
  const { attendance, assignments, createAssignment, addAnnouncement, updateAttendance } = useData();
  const [asgTitle, setAsgTitle] = useState("");
  const [asgSubject, setAsgSubject] = useState("Data Structures & Algorithms");
  const [asgDue, setAsgDue] = useState("2027-01-10");
  const [annTitle, setAnnTitle] = useState("");
  const [annContent, setAnnContent] = useState("");

  const handlePublishAsg = (e) => {
    e.preventDefault();
    if (!asgTitle.trim()) return;
    createAssignment({
      title: asgTitle,
      subject: asgSubject,
      dueDate: asgDue,
      description: "Published by faculty.",
    });
    setAsgTitle("");
  };

  const handlePublishAnn = (e) => {
    e.preventDefault();
    if (!annTitle.trim() || !annContent.trim()) return;
    addAnnouncement({
      title: annTitle,
      content: annContent,
      author: user?.name || "Faculty",
      category: "Academic",
    });
    setAnnTitle("");
    setAnnContent("");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold">Faculty Portal</h1>
        <p className="text-sm text-slate-400">
          {user?.name} • {user?.designation || "Associate Professor"} • {user?.department}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Create Assignment */}
        <form onSubmit={handlePublishAsg} className="glass-panel rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2 font-semibold">
            <FilePlus size={18} className="text-indigo-400" />
            Create New Assignment
          </div>
          <input
            type="text"
            required
            value={asgTitle}
            onChange={(e) => setAsgTitle(e.target.value)}
            placeholder="Assignment Title"
            className="w-full rounded-xl border border-slate-700 bg-slate-900/60 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              type="text"
              value={asgSubject}
              onChange={(e) => setAsgSubject(e.target.value)}
              className="rounded-xl border border-slate-700 bg-slate-900/60 px-3.5 py-2.5 text-sm outline-none"
            />
            <input
              type="date"
              value={asgDue}
              onChange={(e) => setAsgDue(e.target.value)}
              className="rounded-xl border border-slate-700 bg-slate-900/60 px-3.5 py-2.5 text-sm outline-none"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-indigo-600 px-5 py-2 text-sm font-medium text-white hover:bg-indigo-500"
          >
            Publish Assignment
          </button>
        </form>

        {/* Publish Announcement */}
        <form onSubmit={handlePublishAnn} className="glass-panel rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2 font-semibold">
            <Megaphone size={18} className="text-purple-400" />
            Publish Announcement
          </div>
          <input
            type="text"
            required
            value={annTitle}
            onChange={(e) => setAnnTitle(e.target.value)}
            placeholder="Announcement Headline"
            className="w-full rounded-xl border border-slate-700 bg-slate-900/60 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
          />
          <textarea
            rows={2}
            required
            value={annContent}
            onChange={(e) => setAnnContent(e.target.value)}
            placeholder="Details for students..."
            className="w-full rounded-xl border border-slate-700 bg-slate-900/60 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
          />
          <button
            type="submit"
            className="rounded-xl bg-purple-600 px-5 py-2 text-sm font-medium text-white hover:bg-purple-500"
          >
            Post Announcement
          </button>
        </form>
      </div>

      {/* Quick Attendance Control */}
      <div className="glass-panel rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 font-semibold">
            <CalendarCheck size={18} className="text-emerald-400" />
            Quick Attendance Update
          </div>
          <span className="text-xs text-slate-400">Active Assignments: {assignments.length}</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {attendance.map((item) => (
            <div key={item.id} className="rounded-xl border border-slate-800/70 p-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">{item.subject}</p>
                <p className="text-xs text-slate-400">
                  {item.attended}/{item.total} ({Math.round((item.attended / item.total) * 100)}%)
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => updateAttendance(item.id, 1, 1)}
                  className="rounded-lg bg-emerald-500/20 px-2.5 py-1 text-xs text-emerald-300 hover:bg-emerald-500/30"
                >
                  +1 Present
                </button>
                <button
                  type="button"
                  onClick={() => updateAttendance(item.id, 0, 1)}
                  className="rounded-lg bg-rose-500/20 px-2.5 py-1 text-xs text-rose-300 hover:bg-rose-500/30"
                >
                  +1 Absent
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
