// queries.js
import { client } from "./db.js";

async function runQueries() {
  try {
    await client.connect();
    const db = client.db("plp_bookstore");
    const books = db.collection("books");

    // 1. Find all books in a specific genre
    const sciFiBooks = await books.find({ genre: "Science Fiction" }).toArray();
    console.log("Books in 'Science Fiction':", sciFiBooks);

    // 2. Find books published after 2015
    const recentBooks = await books.find({ published_year: { $gt: 2015 } }).toArray();
    console.log("Books published after 2015:", recentBooks);

    // 3. Find books by a specific author
    const rowlingBooks = await books.find({ author: "J.K. Rowling" }).toArray();
    console.log("Books by J.K. Rowling:", rowlingBooks);

    // 4. Update the price of a book
    const updateResult = await books.updateOne(
      { title: "The Martian" },
      { $set: { price: 16.99 } }
    );
    console.log("Update Result:", updateResult.modifiedCount);

    // 5. Delete a book by its title
    const deleteResult = await books.deleteOne({ title: "Dune" });
    console.log("Deleted Books Count:", deleteResult.deletedCount);

    // 6. Advanced queries
    const inStockRecent = await books.find({ in_stock: true, published_year: { $gt: 2010 } })
                                     .project({ title: 1, author: 1, price: 1 })
                                     .toArray();
    console.log("In-stock books after 2010:", inStockRecent);

    const sortedAsc = await books.find().sort({ price: 1 }).toArray();
    console.log("Books sorted by price (asc):", sortedAsc);

    const sortedDesc = await books.find().sort({ price: -1 }).toArray();
    console.log("Books sorted by price (desc):", sortedDesc);

    const page1 = await books.find().skip(0).limit(5).toArray();
    console.log("Paginated books (page 1):", page1);

    // 7. Aggregation
    const avgPriceByGenre = await books.aggregate([
      { $group: { _id: "$genre", avgPrice: { $avg: "$price" } } }
    ]).toArray();
    console.log("Average price by genre:", avgPriceByGenre);

    const mostBooksAuthor = await books.aggregate([
      { $group: { _id: "$author", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 1 }
    ]).toArray();
    console.log("Author with most books:", mostBooksAuthor);

    const booksByDecade = await books.aggregate([
      { $group: { _id: { $floor: { $divide: ["$published_year", 10] } }, count: { $sum: 1 } } }
    ]).toArray();
    console.log("Books by decade:", booksByDecade);

    // 8. Indexing
    await books.createIndex({ title: 1 });
    await books.createIndex({ author: 1, published_year: 1 });

  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

runQueries();
