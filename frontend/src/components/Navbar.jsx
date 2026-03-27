import { MdMenu, MdNotifications, MdSearch } from "react-icons/md";
import { useLocation } from "react-router-dom";

const pageTitles = {
  "/": "Dashboard",
  "/authors": "Authors",
  "/books": "Books",
  "/borrow": "Borrow / Return",
  "/borrowers": "Borrowers",
};

export default function Navbar({ onMenuClick }) {
  const { pathname } = useLocation();
  const title = pageTitles[pathname] ?? "LibraryMS";

  return (
    <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-200/70 shadow-sm">
      <div className="flex items-center gap-4 px-5 py-3">
        {/* Hamburger */}
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-xl text-slate-500 hover:bg-slate-100 transition"
          aria-label="Open menu"
        >
          <MdMenu size={22} />
        </button>

        {/* Page title */}
        <div className="hidden lg:block">
          <h1 className="text-slate-800 font-bold text-lg leading-tight">{title}</h1>
          <p className="text-slate-400 text-xs font-medium">Library Management System</p>
        </div>

        {/* Mobile title */}
        <span className="lg:hidden font-bold text-slate-800 text-base">{title}</span>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Search bar */}
        <div className="hidden sm:flex items-center gap-2 bg-slate-100 rounded-xl px-3 py-2 w-56 border border-slate-200 focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100 transition">
          <MdSearch size={16} className="text-slate-400 shrink-0" />
          <input
            type="text"
            placeholder="Quick search…"
            className="bg-transparent text-sm text-slate-600 placeholder-slate-400 outline-none w-full"
          />
        </div>

        {/* Notifications */}
        <button className="relative p-2 rounded-xl text-slate-500 hover:bg-slate-100 transition">
          <MdNotifications size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-500 rounded-full ring-2 ring-white" />
        </button>

        {/* Avatar */}
        <div className="flex items-center gap-2.5 pl-3 border-l border-slate-200">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold shadow-md">
            A
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-700 leading-tight">Admin</p>
            <p className="text-xs text-slate-400">Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
}
