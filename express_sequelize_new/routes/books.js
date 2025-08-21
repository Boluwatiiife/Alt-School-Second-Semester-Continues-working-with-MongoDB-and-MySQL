const express = require("express");
const bookController = require("../controllers/bookController");

const BookRouter = express.Router();

BookRouter.get("/", bookController.getAllBooks);
BookRouter.get("/:id", bookController.getBookById);
BookRouter.post("/", bookController.addBook);
BookRouter.put("/:id", bookController.updateBookById);
BookRouter.delete("/:id", bookController.deleteBookById);

module.exports = BookRouter;
