const express = require("express");
const router = express.Router();
const db = require("../db");

// GET all authors
router.get("/", (req, res) => {
  db.query("SELECT * FROM authors ORDER BY author_name", (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
});

// ADD author
router.post("/", (req, res) => {
  const { author_name } = req.body;
  if (!author_name?.trim()) return res.status(400).json({ error: "Author name is required." });
  db.query("INSERT INTO authors (author_name) VALUES (?)", [author_name.trim()], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
});

// UPDATE author
router.put("/:id", (req, res) => {
  const { author_name } = req.body;
  if (!author_name?.trim()) return res.status(400).json({ error: "Author name is required." });
  db.query("UPDATE authors SET author_name=? WHERE author_id=?", [author_name.trim(), req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Author updated" });
  });
});

// DELETE author
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM authors WHERE author_id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Author deleted" });
  });
});

module.exports = router;
