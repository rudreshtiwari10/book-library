require('dotenv').config(); 
const mongoose = require('mongoose');

mongoose.connect(process.env.MONGO_URI)
  .then(() => seedData())
  
  .catch(err => console.log(err));

const bookSchema = new mongoose.Schema({
  title: String, author: String, genre: String, publishedDate: Date, price: Number
});

const Book = mongoose.model('Book', bookSchema);

const books = [
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", genre: "Classic", publishedDate: "1925-04-10", price: 10.99 },
  { title: "1984", author: "George Orwell", genre: "Dystopian", publishedDate: "1949-06-08", price: 8.99 },
  { title: "To Kill a Mockingbird", author: "Harper Lee", genre: "Classic", publishedDate: "1960-07-11", price: 12.50 },
  { title: "The Hobbit", author: "J.R.R. Tolkien", genre: "Fantasy", publishedDate: "1937-09-21", price: 15.00 },
  { title: "Harry Potter", author: "J.K. Rowling", genre: "Fantasy", publishedDate: "1997-06-26", price: 20.00 },
  { title: "The Catcher in the Rye", author: "J.D. Salinger", genre: "Classic", publishedDate: "1951-07-16", price: 9.99 },
  { title: "Fahrenheit 451", author: "Ray Bradbury", genre: "Dystopian", publishedDate: "1953-10-19", price: 11.50 },
  { title: "Dune", author: "Frank Herbert", genre: "Sci-Fi", publishedDate: "1965-08-01", price: 18.99 },
  { title: "The Martian", author: "Andy Weir", genre: "Sci-Fi", publishedDate: "2011-02-11", price: 14.99 },
  { title: "It", author: "Stephen King", genre: "Horror", publishedDate: "1986-09-15", price: 19.99 },
  { title: "Brave New World", author: "Aldous Huxley", genre: "Dystopian", publishedDate: "1932-01-01", price: 10.50 },
  { title: "The Alchemist", author: "Paulo Coelho", genre: "Fiction", publishedDate: "1988-01-01", price: 13.00 },
  { title: "Atomic Habits", author: "James Clear", genre: "Self-Help", publishedDate: "2018-10-16", price: 22.00 },
  { title: "Thinking, Fast and Slow", author: "Daniel Kahneman", genre: "Non-Fiction", publishedDate: "2011-10-25", price: 14.00 },
  { title: "Steve Jobs", author: "Walter Isaacson", genre: "Biography", publishedDate: "2011-10-24", price: 25.00 }
];

const seedData = async () => {
  await Book.deleteMany({});
  await Book.insertMany(books);
  console.log("Data seeded successfully!");
  process.exit();
};