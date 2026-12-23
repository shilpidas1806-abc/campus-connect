import { useState } from "react";
import { FileText, CheckCircle2, Clock, Upload } from "lucide-react";
import { useData } from "../context/DataContext";

export default function AssignmentsPage() {
  const { assignments, submitAssignment } = useData();
  const [filter, setFilter] = useState("All");
  const [activeId, setActiveId] = useState(null);
  const [submissionText, setSubmissionText] = useState("");

  const filtered =
    filter === "All" ? assignments : assignments.filter((a) => a.status === filter);

  const handleSubmit = (e, id) => {
    e.preventDefault();
    if (!submissionText.trim()) return;
    submitAssignment(id, submissionText);
    setActiveId(null);
    setSubmissionText("");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">Assignment Management</h1>
          <p className="text-sm text-slate-400">Track deadlines, submit work, and view feedback.</p>
        </div>
        <div className="flex gap-2">
          {["All", "Pending", "Submitted"].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-xl px-4 py-1.5 text-xs font-medium ${
                filter === tab
                  ? "bg-indigo-600 text-white"
                  : "border border-slate-700 text-slate-300 hover:bg-slate-800"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filtered.map((asg) => (
          <div key={asg.id} className="glass-panel rounded-2xl p-6 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div className="flex items-center gap-3">
                <FileText className="text-indigo-400" size={20} />
                <div>
                  <h3 className="font-semibold text-base">{asg.title}</h3>
                  <p className="text-xs text-slate-400">
                    {asg.subject} • Due: {asg.dueDate}
                  </p>
                </div>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                  asg.status === "Submitted"
                    ? "bg-emerald-500/15 text-emerald-300"
                    : "bg-amber-500/15 text-amber-300"
                }`}
              >
                {asg.status === "Submitted" ? <CheckCircle2 size={13} /> : <Clock size={13} />}
                {asg.status}
              </span>
            </div>

            <p className="text-sm text-slate-300">{asg.description}</p>

            {asg.submissionText && (
              <div className="rounded-xl bg-slate-900/60 border border-slate-800 p-3 text-xs text-slate-300">
                <strong>Submission:</strong> {asg.submissionText}
                {asg.feedback && (
                  <p className="mt-1 text-emerald-300">
                    <strong>Faculty Feedback:</strong> {asg.feedback}
                  </p>
                )}
              </div>
            )}

            {asg.status === "Pending" && (
              <div>
                {activeId === asg.id ? (
                  <form onSubmit={(e) => handleSubmit(e, asg.id)} className="flex gap-2 mt-2">
                    <input
                      type="text"
                      required
                      value={submissionText}
                      onChange={(e) => setSubmissionText(e.target.value)}
                      placeholder="Paste GitHub link, Drive URL, or summary..."
                      className="flex-1 rounded-xl border border-slate-700 bg-slate-900/70 px-3.5 py-2 text-sm outline-none focus:border-indigo-500"
                    />
                    <button
                      type="submit"
                      className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-medium text-white hover:bg-indigo-500"
                    >
                      Submit
                    </button>
                  </form>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveId(asg.id)}
                    className="inline-flex items-center gap-2 rounded-xl border border-indigo-500/40 bg-indigo-500/10 px-4 py-2 text-xs font-medium text-indigo-300 hover:bg-indigo-500/20"
                  >
                    <Upload size={14} /> Submit Assignment
                  </button>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
