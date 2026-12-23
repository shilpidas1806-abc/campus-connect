import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";

export default function SettingsPage() {
  const { user, updateProfile } = useAuth();
  const { addToast } = useData();
  const [name, setName] = useState(user?.name || "");
  const [department, setDepartment] = useState(user?.department || "");
  const [year, setYear] = useState(user?.year || "2nd Year");
  const [semester, setSemester] = useState(user?.semester || "3rd Semester");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setDepartment(user.department || "");
      setYear(user.year || "2nd Year");
      setSemester(user.semester || "3rd Semester");
    }
  }, [user]);

  const handleSave = async (e) => {
    e.preventDefault();
    setError("");
    if (!name.trim()) {
      setError("Full Name cannot be empty.");
      return;
    }
    setSaving(true);
    try {
      await updateProfile({
        name: name.trim(),
        department: department.trim(),
        year: year.trim(),
        semester: semester.trim(),
      });
      addToast("Profile updated successfully!", "success");
    } catch (err) {
      setError(err?.message || "Failed to update profile. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold">Profile &amp; Settings</h1>
        <p className="text-sm text-slate-400">Manage your CampusConnect AI account details.</p>
      </div>

      <form onSubmit={handleSave} className="rounded-2xl border border-[#263247] bg-[#111827] p-6 space-y-4">
        {error && (
          <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-300">
            {error}
          </div>
        )}

        <div>
          <label className="block text-xs font-medium text-[#94A3B8] mb-1">Full Name</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-[#263247] bg-[#070B16] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#8AB4F8]"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#94A3B8] mb-1">Email</label>
          <input
            type="email"
            disabled
            value={user?.email || ""}
            className="w-full rounded-xl border border-[#263247] bg-[#070B16]/50 px-3.5 py-2.5 text-sm text-[#94A3B8]"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#94A3B8] mb-1">Department</label>
          <input
            type="text"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="w-full rounded-xl border border-[#263247] bg-[#070B16] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#8AB4F8]"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-[#94A3B8] mb-1">Academic Year</label>
            <input
              type="text"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full rounded-xl border border-[#263247] bg-[#070B16] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#8AB4F8]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#94A3B8] mb-1">Current Semester</label>
            <input
              type="text"
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
              className="w-full rounded-xl border border-[#263247] bg-[#070B16] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#8AB4F8]"
            />
          </div>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1d4ed8] disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
}
