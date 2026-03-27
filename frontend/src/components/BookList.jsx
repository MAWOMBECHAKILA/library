import { useEffect, useState } from "react";
import api from "../services/api";

export default function BookList() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    api.get("/books").then(res => setBooks(res.data));
  }, []);

  return (
    <div>
      <h3>Books</h3>
      {books.map((b) => (
        <div key={b.book_id}>
          {b.title} - Qty: {b.available_quantity}
        </div>
      ))}
    </div>
  );
}