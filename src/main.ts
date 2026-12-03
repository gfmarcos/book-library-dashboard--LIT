import "./componets/BookCard";
import "./componets/BookList";


const bookList = document.createElement("book-list");

bookList.books = [
  {
    title: "1984",
    author: "George Orwell",
    year: 1949,
    bestseller: true,
  },
  {
    title: "To kill a Mockingbird",
    author: "Harper Lee",
    year: 1960,
    bestseller: false,
  },
  {
    title: "The great Gatsby",
    author: "F. Scott",
    year: 1925,
    bestseller: true,
  },
];

document.body.appendChild(bookList);
