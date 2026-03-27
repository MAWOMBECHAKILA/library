export default function Spinner() {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-3">
      <div className="w-11 h-11 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin" />
      <p className="text-sm text-slate-400 font-medium animate-pulse">Loading…</p>
    </div>
  );
}
