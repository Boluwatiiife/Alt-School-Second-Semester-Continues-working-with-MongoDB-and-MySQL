const db = require("../models");
const BookModel = db.books;

async function getAllBooks(req, res) {
  try {
    const books = await BookModel.findAll();
    res.status(200).json(books);
  } catch (err) {
    res.status(500).send(err);
    console.log(err);
  }
}
async function getBookById(req, res) {
  const bookId = req.params.id;
  try {
    const book = await BookModel.findOne({ where: { id: bookId } });
    res.status(200).json({
      text: "here is your book",
      book: book,
    });
  } catch (err) {
    res.status(500).send(err);
    console.log(err);
  }
}

async function addBook(req, res) {
  const bookInfo = req.body;
  try {
    const book = await BookModel.create(bookInfo);
    res.status(200).json({
      message: "book added successfully!",
      data: book,
    });
  } catch (err) {
    res.status(500).send(err);
    console.log(err);
  }
}

async function updateBookById(req, res) {
  const bookId = req.params.id;
  const bookUpdateInfo = req.body;
  try {
    const book = await BookModel.update(bookUpdateInfo, {
      where: {
        id: bookId,
      },
    });
    // console.log(book);
    if (book === null)
      res.status(200).json({
        message: "the book with this id doesnt exist my bro",
      });
    res.status(200).json({
      message: "book updated successfully!",
      data: book,
    });
  } catch (err) {
    res.status(500).send(err);
    console.log(err);
  }
}

async function deleteBookById(req, res) {
  const bookId = req.params.id;

  try {
    const book = await BookModel.destroy({
      where: {
        id: bookId,
      },
    });
    // console.log(book);
    if (book === null)
      res.status(200).json({
        message: "the book with this id doesnt exist my bro",
      });
    res.status(200).json({
      message: "you've deleted this book",
    });
  } catch (err) {
    res.status(500).send(err);
    console.log(err);
  }
}

module.exports = {
  getAllBooks,
  addBook,
  updateBookById,
  getBookById,
  deleteBookById,
};
