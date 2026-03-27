const express = require("express");
const router = express.Router();
const db = require("../db");

// GET borrowers
router.get("/", (req, res) => {
  db.query("SELECT * FROM borrowers", (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
});

// ADD borrower
router.post("/", (req, res) => {
  const { name, age } = req.body;
  db.query(
    "INSERT INTO borrowers (name, age) VALUES (?, ?)",
    [name, age],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(result);
    }
  );
});

// UPDATE borrower
router.put("/:id", (req, res) => {
  const { name, age } = req.body;
  db.query("UPDATE borrowers SET name=?, age=? WHERE borrower_id=?", [name, age, req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Borrower updated" });
  });
});

// DELETE borrower
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM borrowers WHERE borrower_id = ?", [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Borrower deleted" });
  });
});

module.exports = router;