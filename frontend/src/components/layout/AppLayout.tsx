import { Bell, FolderKanban, LayoutDashboard, LogOut } from "lucide-react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuthStore } from "../../store/auth";

const nav = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/projects", label: "Projects", icon: FolderKanban }
];

export function AppLayout() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const title = location.pathname.startsWith("/projects") ? "Projects" : "Dashboard";

  return (
    <div className="min-h-screen bg-[var(--bg-base)]">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 z-30 hidden h-screen w-20 border-r bg-white md:block xl:w-64" style={{ borderColor: "var(--border)" }}>
        <div className="flex h-full flex-col p-4">

          {/* Logo */}
          <div className="mb-8 flex items-center gap-3 px-1">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl font-bold text-white text-lg" style={{ background: "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))" }}>
              T
            </div>
            <span className="hidden text-lg font-bold xl:block" style={{ color: "var(--text-primary)" }}>Task Manager</span>
          </div>

          {/* Nav */}
          <nav className="space-y-1">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? "text-white shadow-sm"
                      : "hover:bg-[var(--bg-surface)]"
                  }`
                }
                style={({ isActive }) => isActive ? {
                  background: "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
                  color: "white",
                  boxShadow: "0 2px 8px rgba(217,119,6,0.25)"
                } : { color: "var(--text-secondary)" }}
              >
                <item.icon size={18} />
                <span className="hidden xl:inline">{item.label}</span>
              </NavLink>
            ))}
          </nav>

          {/* Bottom user section */}
          <div className="mt-auto space-y-1">
            {/* User card */}
            <div className="flex items-center gap-3 rounded-lg p-3" style={{ background: "var(--bg-surface)", border: "1px solid var(--border)" }}>
              <div
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-bold text-white"
                style={{ background: "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))" }}
              >
                {user?.name.slice(0, 1).toUpperCase()}
              </div>
              <div className="hidden min-w-0 xl:block">
                <p className="truncate text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{user?.name}</p>
                <p className="truncate text-xs" style={{ color: "var(--text-muted)" }}>{user?.email}</p>
              </div>
            </div>

            {/* Logout */}
            <button
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150 hover:bg-red-50 hover:text-red-600"
              style={{ color: "var(--text-secondary)" }}
              onClick={() => { logout(); navigate("/login"); }}
            >
              <LogOut size={18} />
              <span className="hidden xl:inline">Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="pb-20 md:ml-20 md:pb-0 xl:ml-64">
        {/* Header */}
        <header
          className="sticky top-0 z-20 flex h-16 items-center justify-between px-4 lg:px-8"
          style={{
            borderBottom: "1px solid var(--border)",
            background: "rgba(250,250,249,0.85)",
            backdropFilter: "blur(12px)"
          }}
        >
          <div>
            <h1 className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>{title}</h1>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>Workspace / {title}</p>
          </div>
          <button
            className="rounded-lg p-2 transition hover:bg-[var(--bg-surface)]"
            style={{ border: "1px solid var(--border)", color: "var(--text-secondary)" }}
            aria-label="Notifications"
          >
            <Bell size={18} />
          </button>
        </header>

        {/* Page content */}
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="p-4 lg:p-8"
        >
          <Outlet />
        </motion.div>
      </main>

      {/* Mobile bottom nav */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-2 p-2 md:hidden"
        style={{
          borderTop: "1px solid var(--border)",
          background: "rgba(255,255,255,0.95)",
          backdropFilter: "blur(12px)"
        }}
      >
        {nav.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex flex-col items-center rounded-lg py-2 text-xs font-medium transition ${
                isActive ? "text-amber-600" : ""
              }`
            }
            style={({ isActive }) => ({ color: isActive ? "var(--accent-primary)" : "var(--text-secondary)" })}
          >
            <item.icon size={20} />
            {item.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}