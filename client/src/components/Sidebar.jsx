import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Pill,
  Send,
  History,
  Heart,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

const links = [
  { to: "/", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/medicines", icon: Pill, label: "Medicines" },
  { to: "/telegram", icon: Send, label: "Telegram" },
  { to: "/history", icon: History, label: "History" },
];

export default function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile toggle */}
      <button
        id="sidebar-toggle"
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-xl bg-white shadow-lg hover:shadow-xl transition-shadow"
      >
        {mobileOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/30 backdrop-blur-sm z-30"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-full w-72 z-40
          bg-white border-r border-surface-200
          flex flex-col
          transition-transform duration-300 ease-in-out
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0 lg:static lg:z-auto
        `}
      >
        {/* Logo */}
        <div className="p-6 border-b border-surface-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-lg shadow-primary-500/25">
              <Heart size={20} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-surface-900 tracking-tight">
                MediNotify
              </h1>
              <p className="text-xs text-surface-400 font-medium">
                Medicine Reminders
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {links.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200
                ${
                  isActive
                    ? "bg-primary-50 text-primary-700 shadow-sm"
                    : "text-surface-500 hover:bg-surface-50 hover:text-surface-700"
                }`
              }
            >
              <Icon size={20} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-surface-100">
          <div className="px-4 py-3 rounded-xl bg-gradient-to-r from-primary-50 to-accent-50">
            <p className="text-xs font-semibold text-surface-700">
              💊 Stay Healthy
            </p>
            <p className="text-xs text-surface-400 mt-1">
              Never miss your medicine
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
