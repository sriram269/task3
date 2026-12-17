const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware: parse incoming JSON request bodies
app.use(express.json());

// In-memory book collection (no database required)
let books = [
  { id: 1, title: "The Alchemist", author: "Paulo Coelho" },
  { id: 2, title: "Wings of Fire", author: "A. P. J. Abdul Kalam" }
];

let nextId = 3;

// Home route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Books REST API is running",
    endpoints: {
      getAllBooks: "GET /books",
      getBookById: "GET /books/:id",
      addBook: "POST /books",
      updateBook: "PUT /books/:id",
      deleteBook: "DELETE /books/:id"
    }
  });
});

// GET: return all books
app.get("/books", (req, res) => {
  res.status(200).json(books);
});

// GET: return one book by ID
app.get("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((item) => item.id === id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "Book ID must be a positive integer" });
  }
  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }

  res.status(200).json(book);
});

// POST: add a new book
app.post("/books", (req, res) => {
  const { title, author } = req.body || {};

  if (typeof title !== "string" || !title.trim() ||
      typeof author !== "string" || !author.trim()) {
    return res.status(400).json({
      error: "Both title and author are required as non-empty strings"
    });
  }

  const newBook = {
    id: nextId++,
    title: title.trim(),
    author: author.trim()
  };

  books.push(newBook);
  res.status(201).json({
    message: "Book added successfully",
    book: newBook
  });
});

// PUT: update a book by ID
app.put("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((item) => item.id === id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "Book ID must be a positive integer" });
  }
  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }

  const { title, author } = req.body || {};

  if (title !== undefined &&
      (typeof title !== "string" || !title.trim())) {
    return res.status(400).json({ error: "Title must be a non-empty string" });
  }
  if (author !== undefined &&
      (typeof author !== "string" || !author.trim())) {
    return res.status(400).json({ error: "Author must be a non-empty string" });
  }
  if (title === undefined && author === undefined) {
    return res.status(400).json({
      error: "Provide at least one field: title or author"
    });
  }

  if (title !== undefined) book.title = title.trim();
  if (author !== undefined) book.author = author.trim();

  res.status(200).json({
    message: "Book updated successfully",
    book
  });
});

// DELETE: remove a book by ID
app.delete("/books/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "Book ID must be a positive integer" });
  }

  const index = books.findIndex((item) => item.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Book not found" });
  }

  const deletedBook = books.splice(index, 1)[0];
  res.status(200).json({
    message: "Book deleted successfully",
    book: deletedBook
  });
});

// Handle invalid JSON and other unexpected errors
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ error: "Invalid JSON in request body" });
  }

  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Books REST API running at http://localhost:${PORT}`);
});
