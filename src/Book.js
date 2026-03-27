import React, { useState } from "react";

function Books() {
  const [books, setBooks] = useState([
    { book_id: 1, title: "React Basics", category: "Programming", year_publisher: 2022, supplier_id: 101, publisher_id: 201, status: "available" },
    { book_id: 2, title: "PHP for Beginners", category: "Programming", year_publisher: 2021, supplier_id: 102, publisher_id: 202, status: "borrowed" },
  ]);

  const [newBook, setNewBook] = useState({
    title: "", category: "", year_publisher: "", supplier_id: "", publisher_id: "", status: "available"
  });

  const [editingId, setEditingId] = useState(null); // Track which book is being edited
  const [editBook, setEditBook] = useState({});    // Store edited values

  // Add a new book
  const addBook = () => {
    if (!newBook.title) return;
    setBooks([...books, { ...newBook, book_id: Date.now() }]);
    setNewBook({ title: "", category: "", year_publisher: "", supplier_id: "", publisher_id: "", status: "available" });
  };

  // Delete a book
  const deleteBook = (id) => setBooks(books.filter(b => b.book_id !== id));

  // Start editing a book
  const startEdit = (book) => {
    setEditingId(book.book_id);
    setEditBook({ ...book });
  };

  // Save edited book
  const saveEdit = (id) => {
    setBooks(books.map(b => b.book_id === id ? editBook : b));
    setEditingId(null);
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingId(null);
    setEditBook({});
  };

  return (
    <div className="card">
      <h2>Books</h2>

      {/* Add Book Form */}
      <div className="add-book-form">
        <input type="text" placeholder="Title" value={newBook.title} onChange={e => setNewBook({...newBook, title: e.target.value})} />
        <input type="text" placeholder="Category" value={newBook.category} onChange={e => setNewBook({...newBook, category: e.target.value})} />
        <input type="number" placeholder="Year" value={newBook.year_publisher} onChange={e => setNewBook({...newBook, year_publisher: e.target.value})} />
        <input type="number" placeholder="Supplier ID" value={newBook.supplier_id} onChange={e => setNewBook({...newBook, supplier_id: e.target.value})} />
        <input type="number" placeholder="Publisher ID" value={newBook.publisher_id} onChange={e => setNewBook({...newBook, publisher_id: e.target.value})} />
        <select value={newBook.status} onChange={e => setNewBook({...newBook, status: e.target.value})}>
          <option value="available">Available</option>
          <option value="borrowed">Borrowed</option>
        </select>
        <button className="add-btn" onClick={addBook}>Add Book</button>
      </div>

      {/* Books Table */}
      <table>
        <thead>
          <tr>
            <th>ID</th><th>Title</th><th>Category</th><th>Year</th><th>Supplier</th><th>Publisher</th><th>Status</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map(b => (
            <tr key={b.book_id}>
              <td>{b.book_id}</td>
              <td>
                {editingId === b.book_id ? (
                  <input type="text" value={editBook.title} onChange={e => setEditBook({...editBook, title: e.target.value})} />
                ) : b.title}
              </td>
              <td>
                {editingId === b.book_id ? (
                  <input type="text" value={editBook.category} onChange={e => setEditBook({...editBook, category: e.target.value})} />
                ) : b.category}
              </td>
              <td>
                {editingId === b.book_id ? (
                  <input type="number" value={editBook.year_publisher} onChange={e => setEditBook({...editBook, year_publisher: e.target.value})} />
                ) : b.year_publisher}
              </td>
              <td>
                {editingId === b.book_id ? (
                  <input type="number" value={editBook.supplier_id} onChange={e => setEditBook({...editBook, supplier_id: e.target.value})} />
                ) : b.supplier_id}
              </td>
              <td>
                {editingId === b.book_id ? (
                  <input type="number" value={editBook.publisher_id} onChange={e => setEditBook({...editBook, publisher_id: e.target.value})} />
                ) : b.publisher_id}
              </td>
              <td>
                {editingId === b.book_id ? (
                  <select value={editBook.status} onChange={e => setEditBook({...editBook, status: e.target.value})}>
                    <option value="available">Available</option>
                    <option value="borrowed">Borrowed</option>
                  </select>
                ) : b.status}
              </td>
              <td>
                {editingId === b.book_id ? (
                  <>
                    <button className="add-btn" onClick={() => saveEdit(b.book_id)}>Save</button>
                    <button className="delete-btn" onClick={cancelEdit}>Cancel</button>
                  </>
                ) : (
                  <>
                    <button className="add-btn" onClick={() => startEdit(b)}>Edit</button>
                    <button className="delete-btn" onClick={() => deleteBook(b.book_id)}>Delete</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Footer */}
     
    </div>
  );
}

export default Books;
