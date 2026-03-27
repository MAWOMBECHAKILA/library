import axios from "axios";

// Base API instance pointing to the Express backend
const api = axios.create({
  baseURL: "http://localhost:5000",
});

// ── Authors ────────────────────────────────────────────
export const getAuthors = () => api.get("/authors");
export const addAuthor = (data) => api.post("/authors", data);
export const updateAuthor = (id, data) => api.put(`/authors/${id}`, data);
export const deleteAuthor = (id) => api.delete(`/authors/${id}`);

// ── Books ──────────────────────────────────────────────
export const getBooks = () => api.get("/books");
export const addBook = (data) => api.post("/books", data);
export const updateBook = (id, data) => api.put(`/books/${id}`, data);
export const deleteBook = (id) => api.delete(`/books/${id}`);

// ── Borrowers ──────────────────────────────────────────
export const getBorrowers = () => api.get("/borrowers");
export const addBorrower = (data) => api.post("/borrowers", data);
export const updateBorrower = (id, data) => api.put(`/borrowers/${id}`, data);
export const deleteBorrower = (id) => api.delete(`/borrowers/${id}`);

// ── Borrow / Return ────────────────────────────────────
export const getBorrows = () => api.get("/borrow");
export const borrowBook = (data) => api.post("/borrow", data);
export const returnBook = (id) => api.put(`/borrow/${id}`);
export const deleteBorrow = (id) => api.delete(`/borrow/${id}`);

export default api;
