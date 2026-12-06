import { use } from "react";
import BookCard from "../Books/BookCard";
import { getAllBooks } from "../lib/getAllBooks";

export default function BooksSection() {
  const books = use(getAllBooks());

  return (
    <section className="mt-24">
      <h2 className="text-center font-heading text-4xl font-bold text-dark">
        Books
      </h2>

      <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {books.map((book) => (
          <BookCard key={book.bookId} book={book} />
        ))}
      </div>
    </section>
  );
}
