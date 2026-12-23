import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";

export default function SettingsPage() {
  const { user, updateProfile } = useAuth();
  const { addToast } = useData();
  const [name, setName] = useState(user?.name || "");
  const [department, setDepartment] = useState(user?.department || "");

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile({ name, department });
    addToast("Profile updated successfully!", "success");
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold">Profile &amp; Settings</h1>
        <p className="text-sm text-slate-400">Manage your CampusConnect AI account details.</p>
      </div>

      <form onSubmit={handleSave} className="glass-panel rounded-2xl p-6 space-y-4">
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1">Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1">Email</label>
          <input
            type="email"
            disabled
            value={user?.email || ""}
            className="w-full rounded-xl border border-slate-800 bg-slate-900/40 px-3.5 py-2.5 text-sm text-slate-500"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1">Department</label>
          <input
            type="text"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
          />
        </div>
        <button
          type="submit"
          className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-500"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
}
