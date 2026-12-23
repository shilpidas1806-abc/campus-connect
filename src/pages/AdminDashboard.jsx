import { ShieldCheck, Users, Building2, Bell } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";

export default function AdminDashboard() {
  const { users } = useAuth();
  const { announcements, assignments } = useData();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold">Administrator Console</h1>
        <p className="text-sm text-slate-400">
          Centralized governance, user directory, and campus-wide operational metrics.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-panel rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Registered Users</span>
            <Users size={16} className="text-indigo-400" />
          </div>
          <p className="mt-2 text-2xl font-bold">{users.length}</p>
        </div>
        <div className="glass-panel rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Active Assignments</span>
            <Building2 size={16} className="text-purple-400" />
          </div>
          <p className="mt-2 text-2xl font-bold">{assignments.length}</p>
        </div>
        <div className="glass-panel rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Campus Notices</span>
            <Bell size={16} className="text-emerald-400" />
          </div>
          <p className="mt-2 text-2xl font-bold">{announcements.length}</p>
        </div>
      </div>

      <div className="glass-panel rounded-2xl p-6">
        <div className="flex items-center gap-2 font-semibold mb-4">
          <ShieldCheck size={18} className="text-indigo-400" />
          User Directory &amp; Role Access
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-800 text-xs uppercase text-slate-400">
              <tr>
                <th className="py-3 pr-4">Name</th>
                <th className="py-3 pr-4">Email</th>
                <th className="py-3 pr-4">Role</th>
                <th className="py-3">Department</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="py-3 pr-4 font-medium">{u.name}</td>
                  <td className="py-3 pr-4 text-slate-400">{u.email}</td>
                  <td className="py-3 pr-4">
                    <span className="rounded-full bg-indigo-500/15 px-2.5 py-0.5 text-xs capitalize text-indigo-300">
                      {u.role}
                    </span>
                  </td>
                  <td className="py-3 text-slate-400">{u.department}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
