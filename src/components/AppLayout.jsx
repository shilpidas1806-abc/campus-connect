import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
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
  ChevronDown,
  Sparkles,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import FloatingAIWidget from "./FloatingAIWidget";

export function getInitials(name = "") {
  return (
    name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "ST"
  );
}

export default function AppLayout({ children }) {
  const { user, logout } = useAuth();
  const { notifications, toasts } = useData();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const navigate = useNavigate();

  const unreadCount = notifications.filter((n) => !n.read).length;
  const dashboardPath =
    user?.role === "faculty" ? "/faculty" : user?.role === "admin" ? "/admin" : "/student";

  const primaryNav = [
    { label: "Dashboard", to: dashboardPath, icon: LayoutDashboard },
    { label: "Attendance", to: "/attendance", icon: CalendarCheck },
    { label: "Assignments", to: "/assignments", icon: FileText },
    { label: "Materials", to: "/materials", icon: BookOpen },
    { label: "Timetable", to: "/timetable", icon: Clock },
  ];

  const moreNav = [
    { label: "Analytics", to: "/analytics", icon: BarChart3 },
    { label: "Communication", to: "/communication", icon: MessageSquare },
    { label: "Campus Services", to: "/services", icon: Compass },
    { label: "Lost & Found", to: "/lost-found", icon: PackageSearch },
    { label: "Notifications", to: "/notifications", icon: Bell, badge: unreadCount },
    { label: "Profile & Settings", to: "/settings", icon: Settings },
  ];

  const handleLogout = async () => {
    await logout();
    navigate("/auth");
  };

  const initials = getInitials(user?.name);

  return (
    <div className="min-h-screen flex flex-col bg-[#070B16] text-white overflow-x-hidden">
      {/* Compact Sticky Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-[#263247] bg-[#070B16]/95 backdrop-blur-md">
        <div className="mx-auto max-w-[1100px] px-4 sm:px-6">
          <div className="flex h-14 items-center justify-between gap-4">
            {/* Logo */}
            <div className="flex items-center gap-2 shrink-0">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#2563EB] text-white">
                <Sparkles size={14} />
              </div>
              <span className="font-semibold text-sm tracking-tight text-white">
                CampusConnect
              </span>
            </div>

            {/* Primary Nav + More Dropdown (Desktop) */}
            <nav className="hidden md:flex items-center gap-1">
              {primaryNav.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      `flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                        isActive
                          ? "bg-[#111827] text-[#8AB4F8] border border-[#263247]"
                          : "text-[#94A3B8] hover:text-white hover:bg-[#111827]/60"
                      }`
                    }
                  >
                    <Icon size={14} />
                    {item.label}
                  </NavLink>
                );
              })}

              {/* More Menu */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setMoreOpen((o) => !o)}
                  className="flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#94A3B8] hover:text-white hover:bg-[#111827]/60"
                >
                  More
                  {unreadCount > 0 && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
                  )}
                  <ChevronDown size={13} />
                </button>

                {moreOpen && (
                  <div
                    onMouseLeave={() => setMoreOpen(false)}
                    className="absolute right-0 mt-1.5 w-48 rounded-2xl border border-[#263247] bg-[#111827] p-1.5 shadow-xl"
                  >
                    {moreNav.map((item) => {
                      const Icon = item.icon;
                      return (
                        <NavLink
                          key={item.to}
                          to={item.to}
                          onClick={() => setMoreOpen(false)}
                          className={({ isActive }) =>
                            `flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium ${
                              isActive
                                ? "bg-[#070B16] text-[#8AB4F8]"
                                : "text-[#94A3B8] hover:bg-[#070B16]/60 hover:text-white"
                            }`
                          }
                        >
                          <span className="flex items-center gap-2">
                            <Icon size={14} />
                            {item.label}
                          </span>
                          {item.badge > 0 && (
                            <span className="rounded-full bg-[#2563EB] px-1.5 py-0.5 text-[10px] text-white">
                              {item.badge}
                            </span>
                          )}
                        </NavLink>
                      );
                    })}
                  </div>
                )}
              </div>
            </nav>

            {/* Right Profile + Logout */}
            <div className="flex items-center gap-2.5 shrink-0">
              <NavLink
                to="/settings"
                className="flex items-center gap-2 rounded-lg border border-[#263247] bg-[#111827] px-2.5 py-1 hover:border-[#8AB4F8]/50 transition-colors"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#2563EB] text-[11px] font-semibold text-white">
                  {initials}
                </span>
                <span className="hidden sm:inline text-xs font-medium text-white max-w-[110px] truncate">
                  {user?.name}
                </span>
              </NavLink>

              <button
                type="button"
                onClick={handleLogout}
                title="Sign Out"
                className="p-1.5 rounded-lg text-[#94A3B8] hover:text-rose-400 hover:bg-[#111827] transition-colors"
              >
                <LogOut size={15} />
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen((o) => !o)}
                aria-label="Toggle navigation"
                className="md:hidden p-1.5 rounded-lg border border-[#263247] text-[#94A3B8]"
              >
                {mobileOpen ? <X size={17} /> : <Menu size={17} />}
              </button>
            </div>
          </div>

          {/* Mobile Collapsible Menu */}
          {mobileOpen && (
            <nav className="md:hidden pb-4 pt-2 grid grid-cols-2 gap-1.5 border-t border-[#263247]">
              {[...primaryNav, ...moreNav].map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium ${
                        isActive
                          ? "bg-[#111827] text-[#8AB4F8] border border-[#263247]"
                          : "text-[#94A3B8] hover:text-white"
                      }`
                    }
                  >
                    <Icon size={14} />
                    {item.label}
                  </NavLink>
                );
              })}
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 mx-auto w-full max-w-[1100px] px-4 sm:px-6 py-6">{children}</main>

      {/* Floating Bottom-Right AI Assistant */}
      <FloatingAIWidget />

      {/* Toast Notifications */}
      <div className="fixed bottom-5 left-5 z-50 flex flex-col gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="rounded-xl border border-[#263247] bg-[#111827] px-4 py-2.5 text-xs text-white shadow-xl"
          >
            {t.message}
          </div>
        ))}
      </div>
    </div>
  );
}
