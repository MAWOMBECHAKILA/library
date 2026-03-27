import { useEffect, useState } from "react";
import { MdAdd, MdClose, MdDelete, MdSearch, MdPerson, MdAutoStories, MdEdit } from "react-icons/md";
import { getAuthors, addAuthor, updateAuthor, deleteAuthor } from "../services/api";
import Table from "../components/Table";
import Spinner from "../components/Spinner";
import ErrorAlert from "../components/ErrorAlert";

export default function AuthorsPage() {
  const [authors, setAuthors] = useState([]);
  const [search, setSearch] = useState("");
  const [name, setName] = useState("");
  const [nameError, setNameError] = useState("");
  const [editId, setEditId] = useState(null); // null = add mode, number = edit mode
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [apiError, setApiError] = useState("");
  const [showForm, setShowForm] = useState(false);

  const fetchAuthors = () =>
    getAuthors()
      .then((r) => setAuthors(r.data))
      .catch(() => setApiError("Could not load authors."))
      .finally(() => setLoading(false));

  useEffect(() => { fetchAuthors(); }, []);

  const openAdd = () => { setEditId(null); setName(""); setNameError(""); setShowForm(true); };
  const openEdit = (a) => { setEditId(a.author_id); setName(a.author_name); setNameError(""); setShowForm(true); };
  const closeForm = () => { setShowForm(false); setEditId(null); setName(""); setNameError(""); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return setNameError("Author name is required.");
    setNameError("");
    setSubmitting(true);
    try {
      if (editId) {
        await updateAuthor(editId, { author_name: name });
      } else {
        await addAuthor({ author_name: name });
      }
      closeForm();
      fetchAuthors();
    } catch {
      setApiError(editId ? "Failed to update author." : "Failed to add author.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this author? This will affect linked books.")) return;
    setDeleting(id);
    try {
      await deleteAuthor(id);
      fetchAuthors();
    } catch {
      setApiError("Failed to delete author. They may have books linked to them.");
    } finally {
      setDeleting(null);
    }
  };

  const filtered = authors.filter((a) =>
    a.author_name.toLowerCase().includes(search.toLowerCase()) ||
    String(a.author_id).includes(search)
  );

  const avatarColor = (name) => {
    const colors = ["bg-indigo-100 text-indigo-600", "bg-purple-100 text-purple-600",
      "bg-pink-100 text-pink-600", "bg-sky-100 text-sky-600", "bg-emerald-100 text-emerald-600"];
    return colors[name.charCodeAt(0) % colors.length];
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-slate-800">Authors</h1>
          <p className="text-slate-400 text-sm mt-0.5">{authors.length} author{authors.length !== 1 ? "s" : ""} registered</p>
        </div>
        <button
          onClick={() => showForm ? closeForm() : openAdd()}
          className={`flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-xl transition shadow-sm
            ${showForm ? "bg-slate-100 text-slate-600 hover:bg-slate-200" : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-200"}`}
        >
          {showForm ? <MdClose size={18} /> : <MdAdd size={18} />}
          {showForm ? "Cancel" : "Add Author"}
        </button>
      </div>

      <ErrorAlert message={apiError} />

      {/* Form */}
      {showForm && (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className={`bg-gradient-to-r px-6 py-4 border-b border-slate-100 ${editId ? "from-amber-50 to-orange-50" : "from-indigo-50 to-purple-50"}`}>
            <div className="flex items-center gap-3">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${editId ? "bg-amber-100 text-amber-600" : "bg-indigo-100 text-indigo-600"}`}>
                {editId ? <MdEdit size={20} /> : <MdAutoStories size={20} />}
              </div>
              <div>
                <h2 className="text-slate-800">{editId ? "Edit Author" : "New Author"}</h2>
                <p className="text-xs text-slate-400">{editId ? `Editing Author #${editId}` : "Add a new author to the library"}</p>
              </div>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="p-6">
            <div className="flex gap-4 items-start">
              <div className="flex-1">
                <label className="block text-sm font-semibold text-slate-600 mb-1.5">Author Name</label>
                <div className="relative">
                  <MdPerson size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="e.g. J.K. Rowling"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={`w-full pl-9 pr-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition
                      ${nameError ? "border-red-400 bg-red-50" : "border-slate-200 bg-slate-50 focus:bg-white"}`}
                  />
                </div>
                {nameError && <p className="text-xs text-red-500 mt-1.5">⚠ {nameError}</p>}
              </div>
              <button
                type="submit"
                disabled={submitting}
                className={`mt-7 disabled:opacity-60 text-white text-sm font-semibold px-6 py-2.5 rounded-xl transition shadow-md
                  ${editId ? "bg-amber-500 hover:bg-amber-600 shadow-amber-200" : "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200"}`}
              >
                {submitting ? "Saving…" : editId ? "Update Author" : "Save Author"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Search */}
      <div className="relative">
        <MdSearch size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input type="text" placeholder="Search authors by name or ID…" value={search}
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
          columns={["ID", "Author Name", "Actions"]}
          data={filtered}
          emptyMessage="No authors found."
          renderRow={(a) => (
            <tr key={a.author_id} className="hover:bg-slate-50/80 transition-colors group">
              <td className="px-5 py-3.5 text-slate-400 text-xs font-mono">#{a.author_id}</td>
              <td className="px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold ${avatarColor(a.author_name)}`}>
                    {a.author_name[0]?.toUpperCase()}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800 text-sm">{a.author_name}</p>
                    <p className="text-xs text-slate-400">Author ID #{a.author_id}</p>
                  </div>
                </div>
              </td>
              <td className="px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => openEdit(a)}
                    className="flex items-center gap-1.5 text-xs font-semibold text-amber-500 hover:text-amber-700 hover:bg-amber-50 px-3 py-1.5 rounded-lg transition"
                  >
                    <MdEdit size={14} /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(a.author_id)}
                    disabled={deleting === a.author_id}
                    className="flex items-center gap-1.5 text-xs font-semibold text-red-400 hover:text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-lg disabled:opacity-50 transition"
                  >
                    <MdDelete size={14} />
                    {deleting === a.author_id ? "Deleting…" : "Delete"}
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
