const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/authors", require("./routes/authors"));
app.use("/books", require("./routes/books"));
app.use("/borrowers", require("./routes/borrowers"));
app.use("/borrow", require("./routes/borrow"));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});