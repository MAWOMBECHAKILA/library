import { useEffect, useState, useCallback } from "react";
import { MdMenuBook, MdSwapHoriz, MdCheckCircle, MdPeople, MdRefresh, MdTrendingUp } from "react-icons/md";
import { getBooks, getBorrows, getBorrowers } from "../services/api";
import StatCard from "../components/StatCard";
import Spinner from "../components/Spinner";
import Table from "../components/Table";

export default function Dashboard() {
  const [books, setBooks] = useState([]);
  const [borrows, setBorrows] = useState([]);
  const [borrowers, setBorrowers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAll = useCallback(() => {
    setLoading(true);
    setError("");
    Promise.allSettled([getBooks(), getBorrows(), getBorrowers()])
      .then(([b, br, bw]) => {
        const allFailed = [b, br, bw].every((r) => r.status === "rejected");
        if (allFailed) {
          setError("Cannot reach the server. Make sure the backend is running on port 5000.");
          return;
        }
        if (b.status === "fulfilled") setBooks(b.value.data);
        if (br.status === "fulfilled") setBorrows(br.value.data);
        if (bw.status === "fulfilled") setBorrowers(bw.value.data);
        if ([b, br, bw].some((r) => r.status === "rejected")) setError("Some data could not be loaded.");
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const totalCopies = books.reduce((s, b) => s + (b.available_quantity || 0), 0);
  const borrowed = borrows.filter((b) => b.status === "borrowed").length;
  const returned = borrows.filter((b) => b.status === "returned").length;
  const recent = [...borrows].slice(0, 5);

  const bookTitle = (id) => books.find((b) => b.book_id == id)?.title ?? `#${id}`;
  const borrowerName = (id) => borrowers.find((b) => b.borrower_id == id)?.name ?? `#${id}`;

  if (loading) return <Spinner />;

  if (error && !books.length && !borrows.length && !borrowers.length) {
    return (
      <div className="flex flex-col items-center justify-center py-32 gap-5">
        <div className="w-20 h-20 rounded-full bg-red-50 flex items-center justify-center text-4xl">⚠️</div>
        <div className="text-center">
          <h2 className="text-slate-700 font-bold text-lg mb-1">Server Unreachable</h2>
          <p className="text-slate-500 text-sm max-w-sm">{error}</p>
        </div>
        <button
          onClick={fetchAll}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-6 py-2.5 rounded-xl transition shadow-md shadow-indigo-200"
        >
          <MdRefresh size={18} /> Retry Connection
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-slate-800">Dashboard</h1>
          <p className="text-slate-400 text-sm mt-0.5">Welcome back, Admin 👋</p>
        </div>
        <button
          onClick={fetchAll}
          className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 text-sm font-medium px-3 py-2 rounded-xl hover:bg-indigo-50 transition"
        >
          <MdRefresh size={17} /> Refresh
        </button>
      </div>

      {error && (
        <div className="flex items-center justify-between bg-amber-50 border border-amber-200 text-amber-700 rounded-2xl px-4 py-3 text-sm">
          <span className="font-medium">⚠️ {error}</span>
          <button onClick={fetchAll} className="flex items-center gap-1 text-xs font-semibold underline">
            <MdRefresh size={13} /> Retry
          </button>
        </div>
      )}

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Total Books" value={books.length} icon={<MdMenuBook />}
          color="bg-gradient-to-br from-indigo-500 to-indigo-600" sub={`${totalCopies} copies available`} />
        <StatCard label="Available Copies" value={totalCopies} icon={<MdCheckCircle />}
          color="bg-gradient-to-br from-emerald-500 to-emerald-600" sub="Ready to borrow" />
        <StatCard label="Currently Borrowed" value={borrowed} icon={<MdSwapHoriz />}
          color="bg-gradient-to-br from-amber-500 to-orange-500" sub={`${returned} returned total`} />
        <StatCard label="Total Borrowers" value={borrowers.length} icon={<MdPeople />}
          color="bg-gradient-to-br from-sky-500 to-cyan-500" sub="Registered members" />
      </div>

      {/* Summary bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
            <MdTrendingUp size={20} />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wide">Borrow Rate</p>
            <p className="text-lg font-extrabold text-slate-800">
              {books.length ? Math.round((borrowed / books.length) * 100) : 0}%
            </p>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
            <MdCheckCircle size={20} />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wide">Return Rate</p>
            <p className="text-lg font-extrabold text-slate-800">
              {borrows.length ? Math.round((returned / borrows.length) * 100) : 0}%
            </p>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
            <MdSwapHoriz size={20} />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wide">Total Transactions</p>
            <p className="text-lg font-extrabold text-slate-800">{borrows.length}</p>
          </div>
        </div>
      </div>

      {/* Recent activity */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-slate-800">Recent Borrow Activity</h2>
            <p className="text-xs text-slate-400 mt-0.5">Last {recent.length} transactions</p>
          </div>
          <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
            {borrowed} active
          </span>
        </div>
        <Table
          columns={["#", "Borrower", "Book", "Borrow Date", "Status"]}
          data={recent}
          emptyMessage="No borrow records yet."
          renderRow={(row) => (
            <tr key={row.borrow_id} className="hover:bg-slate-50/80 transition-colors">
              <td className="px-5 py-3.5 text-slate-400 text-xs font-mono">#{row.borrow_id}</td>
              <td className="px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold">
                    {borrowerName(row.borrower_id)[0]?.toUpperCase()}
                  </div>
                  <span className="text-slate-700 font-medium text-sm">{borrowerName(row.borrower_id)}</span>
                </div>
              </td>
              <td className="px-5 py-3.5 font-semibold text-slate-800 text-sm">{bookTitle(row.book_id)}</td>
              <td className="px-5 py-3.5 text-slate-400 text-sm">
                {row.borrow_date ? new Date(row.borrow_date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "—"}
              </td>
              <td className="px-5 py-3.5">
                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold
                  ${row.status === "borrowed" ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"}`}>
                  {row.status === "borrowed" ? "📖 Borrowed" : "✅ Returned"}
                </span>
              </td>
            </tr>
          )}
        />
      </div>
    </div>
  );
}
