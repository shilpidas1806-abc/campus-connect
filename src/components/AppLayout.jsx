import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Bot,
  CalendarCheck,
  FileText,
  BookOpen,
  Clock,
  BarChart3,
  MessageSquare,
  Bell,
  Settings,
  Compass,
  PackageSearch,
  LogOut,
  Menu,
  X,
  Sun,
  Moon,
  Sparkles,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";

export default function AppLayout({ children }) {
  const { user, logout, isDemoMode } = useAuth();
  const { darkMode, setDarkMode, notifications, toasts } = useData();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const unreadCount = notifications.filter((n) => !n.read).length;

  const dashboardPath =
    user?.role === "faculty"
      ? "/faculty"
      : user?.role === "admin"
      ? "/admin"
      : "/student";

  const navItems = [
    { label: "Dashboard", to: dashboardPath, icon: LayoutDashboard },
    { label: "AI Assistant", to: "/ai-assistant", icon: Bot },
    { label: "Attendance", to: "/attendance", icon: CalendarCheck },
    { label: "Assignments", to: "/assignments", icon: FileText },
    { label: "Study Materials", to: "/materials", icon: BookOpen },
    { label: "Timetable & Exams", to: "/timetable", icon: Clock },
    { label: "Analytics", to: "/analytics", icon: BarChart3 },
    { label: "Communication", to: "/communication", icon: MessageSquare },
    { label: "Campus Services", to: "/services", icon: Compass },
    { label: "Lost & Found AI", to: "/lost-found", icon: PackageSearch },
    { label: "Notifications", to: "/notifications", icon: Bell, badge: unreadCount },
    { label: "Profile & Settings", to: "/settings", icon: Settings },
  ];

  const handleLogout = () => {
    logout();
    navigate("/auth");
  };

  return (
    <div
      className={`min-h-screen flex ${
        darkMode ? "bg-[#060914] text-slate-100" : "bg-slate-50 text-slate-900"
      }`}
    >
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 transform transition-transform duration-300 lg:static lg:translate-x-0 flex flex-col border-r ${
          darkMode ? "bg-[#0b1021] border-slate-800/80" : "bg-white border-slate-200"
        } ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center justify-between px-5 py-5 border-b border-slate-800/40">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-blue-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25">
              <Sparkles size={18} />
            </div>
            <div>
              <span className="font-display font-bold text-base tracking-tight block">
                CampusConnect
              </span>
              <span className="text-[10px] font-mono-code uppercase tracking-widest text-indigo-400">
                AI Platform
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg hover:bg-slate-800/40"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-indigo-600/90 to-purple-600/80 text-white shadow-md shadow-indigo-500/20"
                      : darkMode
                      ? "text-slate-400 hover:bg-slate-800/50 hover:text-slate-100"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`
                }
              >
                <span className="flex items-center gap-3">
                  <Icon size={17} />
                  {item.label}
                </span>
                {item.badge > 0 && (
                  <span className="rounded-full bg-rose-500 px-2 py-0.5 text-[10px] font-semibold text-white">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800/40 space-y-3">
          <div className="flex items-center gap-3 px-2">
            <div className="h-9 w-9 rounded-full bg-indigo-500/20 border border-indigo-400/40 flex items-center justify-center font-semibold text-indigo-300">
              {user?.initials ||
                (user?.name
                  ? user.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()
                  : "SD")}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium truncate">{user?.name}</p>
              <p className="text-xs text-indigo-400 capitalize">{user?.role}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 py-2 text-xs font-medium text-rose-400 hover:bg-rose-500/20 transition-colors"
          >
            <LogOut size={14} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header
          className={`sticky top-0 z-20 flex items-center justify-between px-4 sm:px-8 py-3.5 border-b backdrop-blur-xl ${
            darkMode
              ? "bg-[#060914]/80 border-slate-800/70"
              : "bg-white/80 border-slate-200"
          }`}
        >
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-slate-700/40"
            >
              <Menu size={18} />
            </button>
            {isDemoMode && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-[11px] font-medium text-amber-300">
                Demo Mode (Local Persistence)
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle theme"
              className={`p-2 rounded-xl border transition-colors ${
                darkMode
                  ? "border-slate-800 bg-slate-900/70 text-slate-300 hover:text-white"
                  : "border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {darkMode ? <Sun size={17} /> : <Moon size={17} />}
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-[1400px] w-full mx-auto">{children}</main>
      </div>

      {/* Toast Notifications */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="rounded-xl border border-indigo-500/30 bg-[#0f172a] px-4 py-3 text-sm text-white shadow-xl"
          >
            {t.message}
          </div>
        ))}
      </div>
    </div>
  );
}
