import { useEffect, useState } from "react";
import { MdAdd, MdClose, MdDelete, MdSearch, MdPeople, MdPerson, MdCake, MdEdit } from "react-icons/md";
import { getBorrowers, addBorrower, updateBorrower, deleteBorrower } from "../services/api";
import Table from "../components/Table";
import Spinner from "../components/Spinner";
import ErrorAlert from "../components/ErrorAlert";

const EMPTY = { name: "", age: "" };

const avatarColor = (name) => {
  const colors = [
    "bg-indigo-100 text-indigo-600", "bg-purple-100 text-purple-600",
    "bg-pink-100 text-pink-600", "bg-sky-100 text-sky-600",
    "bg-emerald-100 text-emerald-600", "bg-amber-100 text-amber-600",
  ];
  return colors[(name?.charCodeAt(0) ?? 0) % colors.length];
};

export default function BorrowersPage() {
  const [borrowers, setBorrowers] = useState([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [apiError, setApiError] = useState("");
  const [showForm, setShowForm] = useState(false);

  const fetchBorrowers = () =>
    getBorrowers()
      .then((r) => setBorrowers(r.data))
      .catch(() => setApiError("Could not load borrowers."))
      .finally(() => setLoading(false));

  useEffect(() => { fetchBorrowers(); }, []);

  const openAdd = () => { setEditId(null); setForm(EMPTY); setErrors({}); setShowForm(true); };
  const openEdit = (b) => { setEditId(b.borrower_id); setForm({ name: b.name, age: String(b.age) }); setErrors({}); setShowForm(true); };
  const closeForm = () => { setShowForm(false); setEditId(null); setForm(EMPTY); setErrors({}); };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.age) e.age = "Age is required.";
    else if (Number(form.age) < 1 || Number(form.age) > 120) e.age = "Enter a valid age (1–120).";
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
        await updateBorrower(editId, form);
      } else {
        await addBorrower(form);
      }
      closeForm();
      fetchBorrowers();
    } catch {
      setApiError(editId ? "Failed to update borrower." : "Failed to add borrower.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this borrower?")) return;
    setDeleting(id);
    try {
      await deleteBorrower(id);
      fetchBorrowers();
    } catch {
      setApiError("Failed to delete borrower.");
    } finally {
      setDeleting(null);
    }
  };

  const filtered = borrowers.filter((b) =>
    b.name.toLowerCase().includes(search.toLowerCase()) ||
    String(b.borrower_id).includes(search)
  );

  const inputClass = (key) =>
    `w-full pl-9 pr-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition
    ${errors[key] ? "border-red-400 bg-red-50" : "border-slate-200 bg-slate-50 focus:bg-white"}`;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-slate-800">Borrowers</h1>
          <p className="text-slate-400 text-sm mt-0.5">{borrowers.length} member{borrowers.length !== 1 ? "s" : ""} registered</p>
        </div>
        <button
          onClick={() => showForm ? closeForm() : openAdd()}
          className={`flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-xl transition shadow-sm
            ${showForm ? "bg-slate-100 text-slate-600 hover:bg-slate-200" : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-200"}`}
        >
          {showForm ? <MdClose size={18} /> : <MdAdd size={18} />}
          {showForm ? "Cancel" : "Add Borrower"}
        </button>
      </div>

      <ErrorAlert message={apiError} />

      {/* Form */}
      {showForm && (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className={`bg-gradient-to-r px-6 py-4 border-b border-slate-100 ${editId ? "from-amber-50 to-orange-50" : "from-sky-50 to-indigo-50"}`}>
            <div className="flex items-center gap-3">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${editId ? "bg-amber-100 text-amber-600" : "bg-sky-100 text-sky-600"}`}>
                {editId ? <MdEdit size={20} /> : <MdPeople size={20} />}
              </div>
              <div>
                <h2 className="text-slate-800">{editId ? "Edit Borrower" : "New Borrower"}</h2>
                <p className="text-xs text-slate-400">{editId ? `Editing Member #${editId}` : "Register a new library member"}</p>
              </div>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-slate-600 mb-1.5">Full Name</label>
              <div className="relative">
                <MdPerson size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="text" placeholder="e.g. John Doe" value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputClass("name")} />
              </div>
              {errors.name && <p className="text-xs text-red-500 mt-1.5">⚠ {errors.name}</p>}
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-600 mb-1.5">Age</label>
              <div className="relative">
                <MdCake size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="number" placeholder="e.g. 25" value={form.age} min={1} max={120}
                  onChange={(e) => setForm({ ...form, age: e.target.value })}
                  className={inputClass("age")} />
              </div>
              {errors.age && <p className="text-xs text-red-500 mt-1.5">⚠ {errors.age}</p>}
            </div>
            <div className="sm:col-span-2 flex justify-end pt-1">
              <button type="submit" disabled={submitting}
                className={`disabled:opacity-60 text-white text-sm font-semibold px-8 py-2.5 rounded-xl transition shadow-md
                  ${editId ? "bg-amber-500 hover:bg-amber-600 shadow-amber-200" : "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200"}`}>
                {submitting ? "Saving…" : editId ? "Update Borrower" : "Save Borrower"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Search */}
      <div className="relative">
        <MdSearch size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input type="text" placeholder="Search by name or ID…" value={search}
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
          columns={["ID", "Member", "Age", "Actions"]}
          data={filtered}
          emptyMessage="No borrowers found."
          renderRow={(b) => (
            <tr key={b.borrower_id} className="hover:bg-slate-50/80 transition-colors group">
              <td className="px-5 py-3.5 text-slate-400 text-xs font-mono">#{b.borrower_id}</td>
              <td className="px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold ${avatarColor(b.name)}`}>
                    {b.name[0]?.toUpperCase()}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800 text-sm">{b.name}</p>
                    <p className="text-xs text-slate-400">Member #{b.borrower_id}</p>
                  </div>
                </div>
              </td>
              <td className="px-5 py-3.5">
                <span className="inline-flex items-center gap-1 text-sm text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg font-medium">
                  🎂 {b.age} yrs
                </span>
              </td>
              <td className="px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <button onClick={() => openEdit(b)}
                    className="flex items-center gap-1.5 text-xs font-semibold text-amber-500 hover:text-amber-700 hover:bg-amber-50 px-3 py-1.5 rounded-lg transition">
                    <MdEdit size={14} /> Edit
                  </button>
                  <button onClick={() => handleDelete(b.borrower_id)} disabled={deleting === b.borrower_id}
                    className="flex items-center gap-1.5 text-xs font-semibold text-red-400 hover:text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-lg disabled:opacity-50 transition">
                    <MdDelete size={14} />
                    {deleting === b.borrower_id ? "Deleting…" : "Delete"}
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
