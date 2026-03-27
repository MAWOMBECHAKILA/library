import { useEffect, useState } from "react";
import { MdAdd, MdClose, MdDelete, MdSearch, MdMenuBook, MdCalendarToday, MdInventory, MdEdit } from "react-icons/md";
import { getBooks, addBook, updateBook, deleteBook, getAuthors } from "../services/api";
import Table from "../components/Table";
import Spinner from "../components/Spinner";
import ErrorAlert from "../components/ErrorAlert";

const EMPTY = { title: "", author_id: "", published_date: "", available_quantity: "" };

export default function BooksPage() {
  const [books, setBooks] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [apiError, setApiError] = useState("");
  const [showForm, setShowForm] = useState(false);

  const fetchBooks = () =>
    getBooks()
      .then((r) => setBooks(r.data))
      .catch(() => setApiError("Could not load books."))
      .finally(() => setLoading(false));

  useEffect(() => {
    getAuthors().then((r) => setAuthors(r.data)).catch(() => {});
    fetchBooks();
  }, []);

  const openAdd = () => { setEditId(null); setForm(EMPTY); setErrors({}); setShowForm(true); };
  const openEdit = (book) => {
    setEditId(book.book_id);
    setForm({
      title: book.title,
      author_id: String(book.author_id),
      published_date: book.published_date ? book.published_date.split("T")[0] : "",
      available_quantity: String(book.available_quantity),
    });
    setErrors({});
    setShowForm(true);
  };
  const closeForm = () => { setShowForm(false); setEditId(null); setForm(EMPTY); setErrors({}); };

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = "Title is required.";
    if (!form.author_id) e.author_id = "Please select an author.";
    if (!form.available_quantity) e.available_quantity = "Quantity is required.";
    else if (Number(form.available_quantity) < 0) e.available_quantity = "Must be ≥ 0.";
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) return setErrors(e2);
    setErrors({});
    setSubmitting(true);
    try {
      if (editId) {
        await updateBook(editId, form);
      } else {
        await addBook(form);
      }
      closeForm();
      fetchBooks();
    } catch {
      setApiError(editId ? "Failed to update book." : "Failed to add book.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this book?")) return;
    setDeleting(id);
    try {
      await deleteBook(id);
      fetchBooks();
    } catch {
      setApiError("Failed to delete book.");
    } finally {
      setDeleting(null);
    }
  };

  const authorName = (id) => authors.find((a) => a.author_id == id)?.author_name ?? `#${id}`;
  const filtered = books.filter((b) =>
    b.title.toLowerCase().includes(search.toLowerCase()) ||
    authorName(b.author_id).toLowerCase().includes(search.toLowerCase())
  );

  const inputClass = (key) =>
    `w-full border rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition
    ${errors[key] ? "border-red-400 bg-red-50" : "border-slate-200 bg-slate-50 focus:bg-white"}`;

  const field = (key, label, icon, type = "text", extra = {}) => (
    <div>
      <label className="block text-sm font-semibold text-slate-600 mb-1.5">{label}</label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">{icon}</span>
        <input type={type} value={form[key]}
          onChange={(e) => setForm({ ...form, [key]: e.target.value })}
          className={`${inputClass(key)} pl-9`} {...extra} />
      </div>
      {errors[key] && <p className="text-xs text-red-500 mt-1.5">⚠ {errors[key]}</p>}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-slate-800">Books</h1>
          <p className="text-slate-400 text-sm mt-0.5">{books.length} book{books.length !== 1 ? "s" : ""} in library</p>
        </div>
        <button
          onClick={() => showForm ? closeForm() : openAdd()}
          className={`flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-xl transition shadow-sm
            ${showForm ? "bg-slate-100 text-slate-600 hover:bg-slate-200" : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-200"}`}
        >
          {showForm ? <MdClose size={18} /> : <MdAdd size={18} />}
          {showForm ? "Cancel" : "Add Book"}
        </button>
      </div>

      <ErrorAlert message={apiError} />

      {/* Form */}
      {showForm && (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className={`bg-gradient-to-r px-6 py-4 border-b border-slate-100 ${editId ? "from-amber-50 to-orange-50" : "from-indigo-50 to-blue-50"}`}>
            <div className="flex items-center gap-3">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${editId ? "bg-amber-100 text-amber-600" : "bg-indigo-100 text-indigo-600"}`}>
                {editId ? <MdEdit size={20} /> : <MdMenuBook size={20} />}
              </div>
              <div>
                <h2 className="text-slate-800">{editId ? "Edit Book" : "New Book"}</h2>
                <p className="text-xs text-slate-400">{editId ? `Editing Book #${editId}` : "Fill in the details to add a book"}</p>
              </div>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {field("title", "Book Title", <MdMenuBook size={16} />)}
            <div>
              <label className="block text-sm font-semibold text-slate-600 mb-1.5">Author</label>
              <select value={form.author_id}
                onChange={(e) => setForm({ ...form, author_id: e.target.value })}
                className={inputClass("author_id")}>
                <option value="">— Select author —</option>
                {authors.map((a) => (
                  <option key={a.author_id} value={a.author_id}>{a.author_name}</option>
                ))}
              </select>
              {errors.author_id && <p className="text-xs text-red-500 mt-1.5">⚠ {errors.author_id}</p>}
            </div>
            {field("published_date", "Published Date", <MdCalendarToday size={15} />, "date")}
            {field("available_quantity", "Available Quantity", <MdInventory size={15} />, "number", { min: 0 })}
            <div className="sm:col-span-2 flex justify-end pt-1">
              <button type="submit" disabled={submitting}
                className={`disabled:opacity-60 text-white text-sm font-semibold px-8 py-2.5 rounded-xl transition shadow-md
                  ${editId ? "bg-amber-500 hover:bg-amber-600 shadow-amber-200" : "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200"}`}>
                {submitting ? "Saving…" : editId ? "Update Book" : "Save Book"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Search */}
      <div className="relative">
        <MdSearch size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input type="text" placeholder="Search by title or author…" value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-200 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 shadow-sm transition" />
        {search && (
          <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
            <MdClose size={16} />
          </button>
        )}
      </div>

      {loading ? <Spinner /> : (
        <Table
          columns={["ID", "Title", "Author", "Published", "Qty", "Actions"]}
          data={filtered}
          emptyMessage="No books found."
          renderRow={(book) => (
            <tr key={book.book_id} className="hover:bg-slate-50/80 transition-colors group">
              <td className="px-5 py-3.5 text-slate-400 text-xs font-mono">#{book.book_id}</td>
              <td className="px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-500">
                    <MdMenuBook size={18} />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800 text-sm">{book.title}</p>
                    <p className="text-xs text-slate-400">{book.published_date ? new Date(book.published_date).getFullYear() : "—"}</p>
                  </div>
                </div>
              </td>
              <td className="px-5 py-3.5 text-slate-600 text-sm">{authorName(book.author_id)}</td>
              <td className="px-5 py-3.5 text-slate-400 text-sm">
                {book.published_date ? new Date(book.published_date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "—"}
              </td>
              <td className="px-5 py-3.5">
                <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold
                  ${book.available_quantity > 0 ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-600"}`}>
                  {book.available_quantity > 0 ? "✓" : "✗"} {book.available_quantity}
                </span>
              </td>
              <td className="px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <button onClick={() => openEdit(book)}
                    className="flex items-center gap-1.5 text-xs font-semibold text-amber-500 hover:text-amber-700 hover:bg-amber-50 px-3 py-1.5 rounded-lg transition">
                    <MdEdit size={14} /> Edit
                  </button>
                  <button onClick={() => handleDelete(book.book_id)} disabled={deleting === book.book_id}
                    className="flex items-center gap-1.5 text-xs font-semibold text-red-400 hover:text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-lg disabled:opacity-50 transition">
                    <MdDelete size={14} />
                    {deleting === book.book_id ? "Deleting…" : "Delete"}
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
