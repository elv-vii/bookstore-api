const express = require("express");
const axios = require("axios");

const books = require("./books");
const users = require("./users");

const app = express();
app.use(express.json());

/* =====================================================
   TASK 1 — GET ALL BOOKS (ASYNC CALLBACK)
===================================================== */
app.get("/books", (req, res) => {
  setTimeout(() => {
    res.json(books);
  }, 500);
});

/* =====================================================
   TASK 10 — GET ALL BOOKS (AXIOS + ASYNC/AWAIT)
===================================================== */
app.get("/books-axios", async (req, res) => {
  try {
    const response = await axios.get("http://localhost:3000/books");
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: "Axios error fetching books" });
  }
});

/* =====================================================
   TASK 2 — GET BOOK BY ISBN (PROMISE)
===================================================== */
app.get("/books/isbn/:isbn", (req, res) => {
  const isbn = req.params.isbn;

  new Promise((resolve, reject) => {
    if (books[isbn]) {
      resolve(books[isbn]);
    } else {
      reject("Book not found");
    }
  })
    .then(book => res.json(book))
    .catch(err => res.status(404).json({ error: err }));
});

/* =====================================================
   TASK 3 — GET BOOKS BY AUTHOR (PROMISE)
===================================================== */
app.get("/books/author/:author", (req, res) => {
  const author = req.params.author.toLowerCase();

  new Promise(resolve => {
    const result = Object.values(books).filter(
      book => book.author.toLowerCase() === author
    );
    resolve(result);
  }).then(data => res.json(data));
});

/* =====================================================
   TASK 4 — GET BOOKS BY TITLE (PROMISE)
===================================================== */
app.get("/books/title/:title", (req, res) => {
  const title = req.params.title.toLowerCase();

  new Promise(resolve => {
    const result = Object.values(books).filter(
      book => book.title.toLowerCase().includes(title)
    );
    resolve(result);
  }).then(data => res.json(data));
});

/* =====================================================
   TASK 5 — GET BOOK REVIEWS
===================================================== */
app.get("/books/review/:isbn", (req, res) => {
  const isbn = req.params.isbn;

  if (books[isbn]) {
    res.json(books[isbn].reviews);
  } else {
    res.json({ message: "Book not found" });
  }
});

/* =====================================================
   TASK 6 — REGISTER USER
===================================================== */
app.post("/register", (req, res) => {
  const { username, password } = req.body;

  if (users[username]) {
    return res.json({ message: "User already exists" });
  }

  users[username] = password;
  res.json({ message: "User registered successfully" });
});

/* =====================================================
   TASK 7 — LOGIN USER
===================================================== */
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (users[username] && users[username] === password) {
    res.json({ message: "Login successful" });
  } else {
    res.status(401).json({ message: "Invalid credentials" });
  }
});

/* =====================================================
   TASK 8 — ADD / UPDATE REVIEW
===================================================== */
app.post("/review/:isbn", (req, res) => {
  const isbn = req.params.isbn;
  const { username, review } = req.body;

  if (!books[isbn]) {
    return res.json({ message: "Book not found" });
  }

  books[isbn].reviews[username] = review;
  res.json({ message: "Review added/updated successfully" });
});

/* =====================================================
   TASK 9 — DELETE REVIEW
===================================================== */
app.delete("/review/:isbn", (req, res) => {
  const isbn = req.params.isbn;
  const { username } = req.body;

  if (books[isbn] && books[isbn].reviews[username]) {
    delete books[isbn].reviews[username];
    res.json({ message: "Review deleted successfully" });
  } else {
    res.json({ message: "Review not found" });
  }
});

/* =====================================================
   SERVER
===================================================== */
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
