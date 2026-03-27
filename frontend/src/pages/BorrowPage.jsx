import { useEffect, useState } from "react";
import { MdAdd, MdClose, MdUndo, MdDelete, MdSearch, MdSwapHoriz } from "react-icons/md";
import { getBooks, getBorrowers, getBorrows, borrowBook, returnBook, deleteBorrow } from "../services/api";
import Table from "../components/Table";
import Spinner from "../components/Spinner";
import ErrorAlert from "../components/ErrorAlert";

const EMPTY = { borrower_id: "", book_id: "" };

export default function BorrowPage() {
  const [borrows, setBorrows] = useState([]);
  const [books, setBooks] = useState([]);
  const [borrowers, setBorrowers] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [returning, setReturning] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [apiError, setApiError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const fetchAll = () =>
    Promise.all([getBorrows(), getBooks(), getBorrowers()])
      .then(([br, b, bw]) => {
        setBorrows(br.data);
        setBooks(b.data);
        setBorrowers(bw.data);
      })
      .catch(() => setApiError("Could not load data."))
      .finally(() => setLoading(false));

  useEffect(() => { fetchAll(); }, []);

  const validate = () => {
    const e = {};
    if (!form.borrower_id) e.borrower_id = "Select a borrower.";
    if (!form.book_id) e.book_id = "Select a book.";
    return e;
  };

  const handleBorrow = async (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) return setErrors(e2);
    setErrors({});
    setSubmitting(true);
    try {
      await borrowBook(form);
      setForm(EMPTY);
      setShowForm(false);
      fetchAll();
    } catch {
      setApiError("Failed to borrow book.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReturn = async (id) => {
    setReturning(id);
    try {
      await returnBook(id);
      fetchAll();
    } catch {
      setApiError("Failed to return book.");
    } finally {
      setReturning(null);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this borrow record?")) return;
    setDeleting(id);
    try {
      await deleteBorrow(id);
      fetchAll();
    } catch {
      setApiError("Failed to delete record.");
    } finally {
      setDeleting(null);
    }
  };

  const bookTitle = (id) => books.find((b) => b.book_id == id)?.title ?? `#${id}`;
  const borrowerName = (id) => borrowers.find((b) => b.borrower_id == id)?.name ?? `#${id}`;

  const filtered = borrows
    .filter((r) => filter === "all" || r.status === filter)
    .filter((r) =>
      borrowerName(r.borrower_id).toLowerCase().includes(search.toLowerCase()) ||
      bookTitle(r.book_id).toLowerCase().includes(search.toLowerCase())
    );

  const activeBorrows = borrows.filter((r) => r.status === "borrowed").length;
  const returned = borrows.filter((r) => r.status === "returned").length;

  const selectClass = (key) =>
    `w-full border rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition
    ${errors[key] ? "border-red-400 bg-red-50" : "border-slate-200 bg-slate-50 focus:bg-white"}`;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-slate-800">Borrow / Return</h1>
          <p className="text-slate-400 text-sm mt-0.5">{activeBorrows} active · {returned} returned</p>
        </div>
        <button
          onClick={() => setShowForm((v) => !v)}
          className={`flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-xl transition shadow-sm
            ${showForm ? "bg-slate-100 text-slate-600 hover:bg-slate-200" : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-200"}`}
        >
          {showForm ? <MdClose size={18} /> : <MdAdd size={18} />}
          {showForm ? "Cancel" : "Borrow Book"}
        </button>
      </div>

      <ErrorAlert message={apiError} />

      {/* Form */}
      {showForm && (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 px-6 py-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600">
                <MdSwapHoriz size={20} />
              </div>
              <div>
                <h2 className="text-slate-800">New Borrow Record</h2>
                <p className="text-xs text-slate-400">Select a borrower and an available book</p>
              </div>
            </div>
          </div>
          <form onSubmit={handleBorrow} className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-slate-600 mb-1.5">Borrower</label>
              <select value={form.borrower_id}
                onChange={(e) => setForm({ ...form, borrower_id: e.target.value })}
                className={selectClass("borrower_id")}>
                <option value="">— Select borrower —</option>
                {borrowers.map((b) => (
                  <option key={b.borrower_id} value={b.borrower_id}>{b.name}</option>
                ))}
              </select>
              {errors.borrower_id && <p className="text-xs text-red-500 mt-1.5">⚠ {errors.borrower_id}</p>}
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-600 mb-1.5">Book</label>
              <select value={form.book_id}
                onChange={(e) => setForm({ ...form, book_id: e.target.value })}
                className={selectClass("book_id")}>
                <option value="">— Select book —</option>
                {books.filter((b) => b.available_quantity > 0).map((b) => (
                  <option key={b.book_id} value={b.book_id}>
                    {b.title} ({b.available_quantity} left)
                  </option>
                ))}
              </select>
              {errors.book_id && <p className="text-xs text-red-500 mt-1.5">⚠ {errors.book_id}</p>}
            </div>
            <div className="sm:col-span-2 flex justify-end pt-1">
              <button type="submit" disabled={submitting}
                className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-sm font-semibold px-8 py-2.5 rounded-xl transition shadow-md shadow-indigo-200">
                {submitting ? "Processing…" : "Confirm Borrow"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <MdSearch size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input type="text" placeholder="Search by borrower or book…" value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-200 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 shadow-sm transition" />
          {search && (
            <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
              <MdClose size={16} />
            </button>
          )}
        </div>
        <div className="flex gap-2">
          {["all", "borrowed", "returned"].map((f) => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition capitalize
                ${filter === f
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                  : "bg-white border border-slate-200 text-slate-500 hover:border-indigo-300 hover:text-indigo-600"}`}>
              {f === "all" ? `All (${borrows.length})` : f === "borrowed" ? `Active (${activeBorrows})` : `Returned (${returned})`}
            </button>
          ))}
        </div>
      </div>

      {loading ? <Spinner /> : (
        <Table
          columns={["#", "Borrower", "Book", "Borrow Date", "Return Date", "Status", "Actions"]}
          data={filtered}
          emptyMessage="No borrow records found."
          renderRow={(row) => (
            <tr key={row.borrow_id} className="hover:bg-slate-50/80 transition-colors group">
              <td className="px-5 py-3.5 text-slate-400 text-xs font-mono">#{row.borrow_id}</td>
              <td className="px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold">
                    {borrowerName(row.borrower_id)[0]?.toUpperCase()}
                  </div>
                  <span className="text-slate-700 font-medium text-sm">{borrowerName(row.borrower_id)}</span>
                </div>
              </td>
              <td className="px-5 py-3.5 font-semibold text-slate-800 text-sm">{bookTitle(row.book_id)}</td>
              <td className="px-5 py-3.5 text-slate-400 text-sm">
                {row.borrow_date ? new Date(row.borrow_date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "—"}
              </td>
              <td className="px-5 py-3.5 text-slate-400 text-sm">
                {row.return_date ? new Date(row.return_date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "—"}
              </td>
              <td className="px-5 py-3.5">
                <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold
                  ${row.status === "borrowed" ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"}`}>
                  {row.status === "borrowed" ? "📖 Borrowed" : "✅ Returned"}
                </span>
              </td>
              <td className="px-5 py-3.5">
                <div className="flex items-center gap-2">
                  {row.status === "borrowed" && (
                    <button onClick={() => handleReturn(row.borrow_id)} disabled={returning === row.borrow_id}
                      className="flex items-center gap-1 text-xs font-semibold text-indigo-500 hover:text-indigo-700 hover:bg-indigo-50 px-2.5 py-1.5 rounded-lg disabled:opacity-50 transition">
                      <MdUndo size={14} />
                      {returning === row.borrow_id ? "…" : "Return"}
                    </button>
                  )}
                  <button onClick={() => handleDelete(row.borrow_id)} disabled={deleting === row.borrow_id}
                    className="flex items-center gap-1 text-xs font-semibold text-red-400 hover:text-red-600 hover:bg-red-50 px-2.5 py-1.5 rounded-lg disabled:opacity-50 transition">
                    <MdDelete size={14} />
                    {deleting === row.borrow_id ? "…" : "Delete"}
                  </button>
                </div>
              </td>
            </tr>
          )}
        />
      )}
    </div>
  );
}
