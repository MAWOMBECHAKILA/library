const express = require("express");
const router = express.Router();
const db = require("../db");

// GET all borrow records
router.get("/", (req, res) => {
  db.query("SELECT * FROM borrowed_books ORDER BY borrow_id DESC", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// BORROW BOOK
router.post("/", (req, res) => {
  const { borrower_id, book_id } = req.body;
  db.query(
    "INSERT INTO borrowed_books (borrower_id, book_id, borrow_date, status) VALUES (?, ?, NOW(), 'borrowed')",
    [borrower_id, book_id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      db.query(
        "UPDATE books SET available_quantity = available_quantity - 1 WHERE book_id = ?",
        [book_id]
      );
      res.json({ message: "Book borrowed" });
    }
  );
});

// RETURN BOOK
router.put("/:id", (req, res) => {
  const borrow_id = req.params.id;

  db.query(
    "UPDATE borrowed_books SET status='returned', return_date=NOW() WHERE borrow_id=?",
    [borrow_id],
    (err, result) => {
      if (err) return res.send(err);

      // increase quantity
      db.query(
        `UPDATE books 
         SET available_quantity = available_quantity + 1 
         WHERE book_id = (SELECT book_id FROM borrowed_books WHERE borrow_id=?)`,
        [borrow_id]
      );

      res.send("Book returned");
    }
  );
});

// DELETE borrow record
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM borrowed_books WHERE borrow_id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Record deleted" });
  });
});

module.exports = router;