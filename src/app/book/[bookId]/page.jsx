import { use } from "react";
import { notFound } from "next/navigation";
import BookDetails from "@/components/Books/BookDetails";
import { getBookById } from "@/components/lib/getAllBooks";

export function generateMetadata({ params }) {
  return Promise.resolve(params).then(({ bookId }) =>
    getBookById(bookId).then((book) => ({
      title: book
        ? `${book.bookName} | Book Vibe`
        : "Book not found | Book Vibe",
    })),
  );
}

export default function BookDetailsPage({ params }) {
  const { bookId } = use(Promise.resolve(params));
  const book = use(getBookById(bookId));

  if (!book) return notFound();

  return <BookDetails book={book} />;
}
