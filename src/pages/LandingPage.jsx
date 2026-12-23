import { Link } from "react-router-dom";
import Hero3DOrb from "../components/Hero3DOrb";
import {
  Sparkles,
  Bot,
  CalendarCheck,
  FileText,
  BarChart3,
  ShieldCheck,
  ArrowRight,
  GraduationCap,
  Users,
} from "lucide-react";

const FEATURES = [
  {
    icon: Bot,
    title: "Gemini AI Assistant",
    desc: "Instant academic Q&A, note summarization, practice question generation, and timetable lookups.",
  },
  {
    icon: CalendarCheck,
    title: "Smart Attendance",
    desc: "Subject-wise tracking, automatic percentage calculations, and low-attendance alerts.",
  },
  {
    icon: FileText,
    title: "Assignment Engine",
    desc: "Publish, submit, review, and grade assignments with deadline tracking and feedback.",
  },
  {
    icon: BarChart3,
    title: "Academic Analytics",
    desc: "Interactive Recharts visualizations for student progress, attendance trends, and performance.",
  },
  {
    icon: Users,
    title: "Campus Communication",
    desc: "Department-wise forums, doubt-solving threads, and college-wide announcements.",
  },
  {
    icon: ShieldCheck,
    title: "Role-Based Security",
    desc: "Dedicated Student, Faculty, and Admin portals backed by Firebase security rules.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#060914] text-slate-100">
      {/* Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-800/70 bg-[#060914]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-blue-500 to-purple-600 text-white">
              <Sparkles size={18} />
            </div>
            <span className="font-display text-lg font-bold tracking-tight">CampusConnect AI</span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm text-slate-300">
            <a href="#features" className="hover:text-white transition-colors">
              Features
            </a>
            <a href="#ai-preview" className="hover:text-white transition-colors">
              AI Intelligence
            </a>
            <a href="#roles" className="hover:text-white transition-colors">
              Portals
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/auth"
              className="rounded-xl border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800 transition-colors"
            >
              Sign In
            </Link>
            <Link
              to="/auth"
              className="rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-indigo-500/25 hover:opacity-95 transition-opacity"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 pt-20 pb-24">
        <Hero3DOrb />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.18),transparent_50%),radial-gradient(circle_at_75%_60%,rgba(168,85,247,0.16),transparent_50%)]" />
        <div className="relative mx-auto max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium text-indigo-300 mb-6">
            <Sparkles size={14} />
            Intelligent College Management &amp; Student Support
          </div>

          <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
            One Campus. One Platform.{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Smarter Learning.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
            A centralized digital college ecosystem connecting students, faculty, and
            administrators with Gemini-powered academic assistance, smart attendance, and
            real-time analytics.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/auth"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-indigo-500/25 hover:opacity-95 transition-opacity"
            >
              Launch Demo Platform
              <ArrowRight size={16} />
            </Link>
            <a
              href="#features"
              className="rounded-xl border border-slate-700 bg-slate-900/60 px-6 py-3.5 text-sm font-semibold text-slate-200 hover:bg-slate-800 transition-colors"
            >
              Explore Features
            </a>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-20 border-t border-slate-800/70">
        <div className="text-center mb-14">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Everything Your Campus Needs
          </h2>
          <p className="mt-3 text-slate-400">
            Built for modern universities with role-based workflows and AI intelligence.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="glass-panel rounded-2xl p-6 hover:border-indigo-500/40 transition-colors"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-400">
                  <Icon size={22} />
                </div>
                <h3 className="text-lg font-semibold text-white">{f.title}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Role Benefits */}
      <section id="roles" className="mx-auto max-w-7xl px-6 py-20 border-t border-slate-800/70">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="glass-panel rounded-2xl p-7">
            <GraduationCap className="text-blue-400 mb-4" size={26} />
            <h3 className="text-xl font-bold text-white">For Students</h3>
            <p className="mt-2 text-sm text-slate-400">
              Track attendance, submit assignments, summarize notes with AI, and view exam
              schedules in one place.
            </p>
          </div>
          <div className="glass-panel rounded-2xl p-7">
            <Users className="text-purple-400 mb-4" size={26} />
            <h3 className="text-xl font-bold text-white">For Faculty</h3>
            <p className="mt-2 text-sm text-slate-400">
              Publish assignments, upload study materials, record attendance, and monitor class
              analytics effortlessly.
            </p>
          </div>
          <div className="glass-panel rounded-2xl p-7">
            <ShieldCheck className="text-indigo-400 mb-4" size={26} />
            <h3 className="text-xl font-bold text-white">For Administrators</h3>
            <p className="mt-2 text-sm text-slate-400">
              Oversee departments, manage user roles, publish campus-wide notices, and ensure
              data security.
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-800/70 py-8 text-center text-xs text-slate-500">
        © 2026 CampusConnect AI — Intelligent College Management &amp; Student Support Platform
      </footer>
    </div>
  );
}
