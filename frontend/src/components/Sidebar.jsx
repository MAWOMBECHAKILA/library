import { NavLink } from "react-router-dom";
import {
  MdDashboard, MdMenuBook, MdSwapHoriz, MdPeople, MdPerson,
} from "react-icons/md";

const links = [
  { to: "/", label: "Dashboard", icon: MdDashboard },
  { to: "/authors", label: "Authors", icon: MdPerson },
  { to: "/books", label: "Books", icon: MdMenuBook },
  { to: "/borrow", label: "Borrow / Return", icon: MdSwapHoriz },
  { to: "/borrowers", label: "Borrowers", icon: MdPeople },
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <div className="fixed inset-0 bg-black/50 z-20 lg:hidden backdrop-blur-sm" onClick={onClose} />
      )}

      <aside
        className={`
          fixed top-0 left-0 h-full w-64 z-30 flex flex-col shadow-2xl
          transition-transform duration-300 ease-in-out
          ${open ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0 lg:static lg:z-auto
        `}
        style={{ background: "linear-gradient(180deg, #1e1b4b 0%, #312e81 40%, #1e1b4b 100%)" }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-6 border-b border-white/10">
          <div className="w-9 h-9 rounded-xl bg-indigo-400/20 flex items-center justify-center">
            <MdMenuBook size={22} className="text-indigo-300" />
          </div>
          <div>
            <span className="text-white font-bold text-base tracking-wide block leading-tight">LibraryMS</span>
            <span className="text-indigo-300 text-xs font-medium">Management System</span>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
          <p className="text-indigo-400 text-xs font-semibold uppercase tracking-widest px-3 mb-3">Menu</p>
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
                ${isActive
                  ? "bg-white/15 text-white shadow-lg shadow-indigo-900/30 border border-white/10"
                  : "text-indigo-200 hover:bg-white/8 hover:text-white"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all
                    ${isActive ? "bg-indigo-500 shadow-md shadow-indigo-700/50" : "bg-white/5"}`}>
                    <Icon size={17} />
                  </div>
                  <span>{label}</span>
                  {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-300" />}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-white/10">
          <div className="flex items-center gap-3 bg-white/5 rounded-xl px-3 py-2.5">
            <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white text-sm font-bold">A</div>
            <div>
              <p className="text-white text-xs font-semibold leading-tight">Admin</p>
              <p className="text-indigo-400 text-xs">Administrator</p>
            </div>
          </div>
          <p className="text-indigo-500 text-xs text-center mt-3">© {new Date().getFullYear()} LibraryMS</p>
        </div>
      </aside>
    </>
  );
}
