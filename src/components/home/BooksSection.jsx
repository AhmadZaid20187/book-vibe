import BookCard from "../Books/BookCard";
import { getAllBooks } from "../lib/getAllBooks";

export default async function BooksSection() {
  const books = await getAllBooks();
  // const res = await fetch(
  //   "https://raw.githubusercontent.com/AhmadZaid20187/book-vibe/main/public/data/booksData.json",
  // );

  // if (!res.ok) {
  //   throw new Error(`Failed to load books: ${res.status} ${res.statusText}`);
  // }

  // const books = await res.json();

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
