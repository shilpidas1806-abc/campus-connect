import { Bell, Check } from "lucide-react";
import { useData } from "../context/DataContext";

export default function NotificationsPage() {
  const { notifications, markNotificationRead } = useData();

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold">Notification Center</h1>
        <p className="text-sm text-slate-400">Attendance alerts, assignment deadlines, and notices.</p>
      </div>

      <div className="space-y-3">
        {notifications.map((n) => (
          <div
            key={n.id}
            className={`glass-panel rounded-2xl p-5 flex items-start justify-between gap-4 ${
              n.read ? "opacity-65" : "border-indigo-500/40"
            }`}
          >
            <div className="flex items-start gap-3">
              <Bell size={18} className="text-indigo-400 mt-0.5 shrink-0" />
              <div>
                <h3 className="font-semibold text-sm">{n.title}</h3>
                <p className="text-xs text-slate-400 mt-1">{n.message}</p>
                <span className="text-[11px] text-slate-500 mt-1 block">{n.time}</span>
              </div>
            </div>
            {!n.read && (
              <button
                type="button"
                onClick={() => markNotificationRead(n.id)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-3 py-1.5 text-xs hover:bg-slate-800"
              >
                <Check size={13} /> Mark Read
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
