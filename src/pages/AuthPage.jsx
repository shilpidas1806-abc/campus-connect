import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Sparkles, ArrowLeft } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function AuthPage() {
  const [isRegister, setIsRegister] = useState(false);
  const [role, setRole] = useState("student");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("asmita.lal@campusconnect.edu");
  const [password, setPassword] = useState("password123");
  const [department, setDepartment] = useState("Information Technology");
  const [error, setError] = useState("");
  const { login, register, quickDemoLogin } = useAuth();
  const navigate = useNavigate();

  const redirectByRole = (userRole) => {
    if (userRole === "faculty") navigate("/faculty");
    else if (userRole === "admin") navigate("/admin");
    else navigate("/student");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (isRegister) {
        const created = await register({ name, email, password, role, department });
        redirectByRole(created.role);
      } else {
        const logged = await login(email, password);
        redirectByRole(logged.role);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handleQuickDemo = (demoRole) => {
    const logged = quickDemoLogin(demoRole);
    if (logged) redirectByRole(logged.role);
  };

  return (
    <div className="min-h-screen bg-[#060914] text-slate-100 flex flex-col justify-center px-4 py-12">
      <div className="mx-auto w-full max-w-md">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-white mb-6"
        >
          <ArrowLeft size={14} /> Back to Home
        </Link>

        <div className="glass-panel rounded-3xl p-8 shadow-2xl">
          <div className="flex items-center gap-2.5 mb-6">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
              <Sparkles size={18} />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-white">
                {isRegister ? "Create Account" : "Sign In to CampusConnect"}
              </h1>
              <p className="text-xs text-slate-400">Role-based academic portal</p>
            </div>
          </div>

          {error && (
            <div className="mb-4 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-300">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegister && (
              <>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Asmita Lal"
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-3.5 py-2.5 text-sm text-white outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Role</label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-3.5 py-2.5 text-sm text-white outline-none focus:border-indigo-500"
                  >
                    <option value="student">Student</option>
                    <option value="faculty">Faculty</option>
                    <option value="admin">Administrator</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Department</label>
                  <input
                    type="text"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-3.5 py-2.5 text-sm text-white outline-none focus:border-indigo-500"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-3.5 py-2.5 text-sm text-white outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-3.5 py-2.5 text-sm text-white outline-none focus:border-indigo-500"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 hover:opacity-95 transition-opacity"
            >
              {isRegister ? "Register" : "Sign In"}
            </button>
          </form>

          {/* Quick Demo Access */}
          <div className="mt-6 border-t border-slate-800 pt-5">
            <p className="text-[11px] uppercase tracking-wider text-slate-400 text-center mb-3">
              Instant Demo Access
            </p>
            <div className="grid grid-cols-3 gap-2">
              {["student", "faculty", "admin"].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => handleQuickDemo(r)}
                  className="rounded-xl border border-slate-700 bg-slate-900/60 py-2 text-xs font-medium capitalize text-slate-200 hover:border-indigo-500/60 hover:text-white transition-colors"
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-slate-400">
            {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
            <button
              type="button"
              onClick={() => setIsRegister(!isRegister)}
              className="text-indigo-400 hover:underline font-medium"
            >
              {isRegister ? "Sign In" : "Register"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
