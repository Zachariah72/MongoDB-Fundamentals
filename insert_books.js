// insert_books.js
import { client } from "./db.js";

const booksData = [
  {
    title: "Dune",
    author: "Frank Herbert",
    genre: "Science Fiction",
    published_year: 1965,
    price: 15.99,
    in_stock: true,
    pages: 412,
    publisher: "Chilton Books"
  },
  {
    title: "Harry Potter and the Sorcerer's Stone",
    author: "J.K. Rowling",
    genre: "Fantasy",
    published_year: 1997,
    price: 12.99,
    in_stock: true,
    pages: 309,
    publisher: "Bloomsbury"
  },
  {
    title: "The Martian",
    author: "Andy Weir",
    genre: "Science Fiction",
    published_year: 2011,
    price: 14.99,
    in_stock: true,
    pages: 369,
    publisher: "Crown"
  },
  // add more books up to at least 10
];

async function insertBooks() {
  try {
    await client.connect();
    const db = client.db("plp_bookstore");
    const books = db.collection("books");

    const result = await books.insertMany(booksData);
    console.log(`${result.insertedCount} books inserted`);

  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

insertBooks();
