import { useState } from "react";
import api from "../services/api";

export default function BookForm() {
  const [book, setBook] = useState({
    title: "",
    author_id: "",
    published_date: "",
    available_quantity: ""
  });

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const save = async () => {
    await api.post("/books", book);
    alert("Book added");
  };

  return (
    <div>
      <h3>Add Book</h3>
      <input name="title" placeholder="Title" onChange={handleChange} />
      <input name="author_id" placeholder="Author ID" onChange={handleChange} />
      <input name="published_date" type="date" onChange={handleChange} />
      <input name="available_quantity" placeholder="Quantity" onChange={handleChange} />
      <button onClick={save}>Save</button>
    </div>
  );
}