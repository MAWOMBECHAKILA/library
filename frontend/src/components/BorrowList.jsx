import { useEffect, useState } from "react";
import api from "../services/api";

export default function BorrowList() {
  const [data, setData] = useState([]);

  useEffect(() => {
    api.get("/borrow").then(res => setData(res.data));
  }, []);

  return (
    <div>
      <h3>Borrow Records</h3>
      {data.map((b) => (
        <div key={b.borrow_id}>
          Borrower: {b.borrower_id} | Book: {b.book_id} | {b.status}
        </div>
      ))}
    </div>
  );
}