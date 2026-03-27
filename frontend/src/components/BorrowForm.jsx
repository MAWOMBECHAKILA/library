import { useState } from "react";
import api from "../services/api";

export default function BorrowForm() {
  const [data, setData] = useState({
    borrower_id: "",
    book_id: ""
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const borrow = async () => {
    await api.post("/borrow", data);
    alert("Book borrowed");
  };

  return (
    <div>
      <h3>Borrow Book</h3>
      <input name="borrower_id" placeholder="Borrower ID" onChange={handleChange} />
      <input name="book_id" placeholder="Book ID" onChange={handleChange} />
      <button onClick={borrow}>Borrow</button>
    </div>
  );
}