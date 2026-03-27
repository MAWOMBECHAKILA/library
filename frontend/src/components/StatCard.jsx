export default function StatCard({ label, value, icon, color, sub }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 flex items-center gap-4 hover:shadow-md transition-shadow duration-200">
      <div className={`w-13 h-13 rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg ${color}`}
        style={{ width: 52, height: 52 }}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider truncate">{label}</p>
        <p className="text-3xl font-extrabold text-slate-800 leading-tight mt-0.5">{value ?? "—"}</p>
        {sub && <p className="text-xs text-slate-400 mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}
