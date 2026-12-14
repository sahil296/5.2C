// Service layer: all data access goes through MongoDB 
const Book = require('../models/book.model');

async function getAllBooks() {
  return Book.find({}, { _id: 0, __v: 0 }).sort({ id: 1 });
}

async function getBookById(id) {
  return Book.findOne({ id }, { _id: 0, __v: 0 });
}

module.exports = { getAllBooks, getBookById };
