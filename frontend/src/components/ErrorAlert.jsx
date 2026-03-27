export default function ErrorAlert({ message }) {
  if (!message) return null;
  return (
    <div className="flex items-start gap-3 bg-red-50 border border-red-200 text-red-700 rounded-2xl px-4 py-3.5 text-sm shadow-sm">
      <span className="text-lg leading-none mt-0.5">⚠️</span>
      <span className="font-medium">{message}</span>
    </div>
  );
}
