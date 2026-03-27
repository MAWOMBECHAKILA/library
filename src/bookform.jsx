import { useState } from "react";

function BookForm({ addBook }) {
  const [title, setTitle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title) return;
    addBook(title);
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2 style={{ color: "#4e73df", marginBottom: "15px" }}>Add New Book</h2>
      <input
        type="text"
        placeholder="Book Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button className="add-btn" type="submit">
        Add Book
      </button>
    </form>
  );
}

export default BookForm;
