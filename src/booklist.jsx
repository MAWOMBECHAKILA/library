function BookList({ books, deleteBook }) {
  return (
    <div>
      <h2 style={{ color: "#e74a3b", marginBottom: "15px" }}>Library Books</h2>
      {books.length === 0 ? (
        <p>No books available.</p>
      ) : (
        <ul>
          {books.map((book) => (
            <li key={book.book_id}>
              <span>{book.title}</span>
              <button
                className="delete-btn"
                onClick={() => deleteBook(book.book_id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default BookList;
