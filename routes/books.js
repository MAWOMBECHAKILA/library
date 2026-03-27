const express = require("express");
const router = express.Router();
const db = require("../db");

// GET books
router.get("/", (req, res) => {
  db.query("SELECT * FROM books", (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
});

// ADD book
router.post("/", (req, res) => {
  const { title, author_id, published_date, available_quantity } = req.body;
  db.query(
    "INSERT INTO books (title, author_id, published_date, available_quantity) VALUES (?, ?, ?, ?)",
    [title, author_id, published_date, available_quantity],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(result);
    }
  );
});

// UPDATE book
router.put("/:id", (req, res) => {
  const { title, author_id, published_date, available_quantity } = req.body;
  db.query(
    "UPDATE books SET title=?, author_id=?, published_date=?, available_quantity=? WHERE book_id=?",
    [title, author_id, published_date, available_quantity, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Book updated" });
    }
  );
});

// DELETE book
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM books WHERE book_id = ?", [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Book deleted" });
  });
});

module.exports = router;