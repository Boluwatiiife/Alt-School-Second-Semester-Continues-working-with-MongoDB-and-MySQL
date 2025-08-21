const express = require("express");
const BookModel = require("../model/book");

const bookRoute = express.Router();

//CRUD routes ==> CREATE, READ, UPDATE, DELETE

// READ
bookRoute.get("/", (req, res) => {
  BookModel.find()
    .then((books) => {
      res.status(200).send(books);
    })
    .catch((err) => {
      console.log(err);
      res.status(500).send(err.message);
    });
});

// READ BY ID
bookRoute.get("/:id", (req, res) => {
  const id = req.params.id;
  console.log(id);
  // find and return book by ID
  BookModel.findById(id)
    .then((book) => {
      res.status(200).send(book);
    })
    .catch((err) => {
      res.status(500).send({
        message: err.message,
        text: "input correct id please",
      });
    });
});

// CREATE
bookRoute.post("/", (req, res) => {
  const book = req.body;
  console.log(book);

  // add the book to the database
  BookModel.create(book)
    .then((book) => {
      res.status(201).send({
        message: "book added successfully!",
        data: book,
      });
    })
    .catch((err) => {
      res.status(400).send(err);
    });
});

// UPDATE
bookRoute.put("/:id", (req, res) => {
  const id = req.params.id;
  const book = req.body;
  console.log(`updating book with id: ${id}`);

  BookModel.findByIdAndUpdate(id, book, { new: true })
    .then((book) => {
      res.status(200).send({
        text: "you've successfully updated this book",
        book: book,
      });
    })
    .catch((err) => {
      res.status(500).send(err.message);
    });
});

// DELETE
bookRoute.delete("/:id", (req, res) => {
  const id = req.params.id;
  const book = req.body;
  console.log(`deleting book with id: ${id}`);

  // delete book
  BookModel.findByIdAndDelete(id, book)
    .then((book) => {
      res.status(200).send(`you've deleted this book: ${book.title}`);
    })
    .catch((err) => {
      res.status(500).send(err.message);
    });
});

module.exports = bookRoute;
