import { Suspense, use } from "react";
import ListedBooks from "@/components/listed-books/ListedBooks";
import { getAllBooks } from "@/components/lib/getAllBooks";

export const metadata = {
  title: "Listed Books | Book Vibe",
};

function ListedBooksContent() {
  const books = use(getAllBooks());
  return <ListedBooks books={books} />;
}

export default function ListedBooksPage() {
  return (
    <section>
      <h1 className="rounded-2xl bg-soft py-6 text-center font-heading text-3xl font-bold text-dark">
        Books
      </h1>

      <Suspense
        fallback={
          <p className="mt-10 text-center text-dark/60">
            Loading your books...
          </p>
        }
      >
        <ListedBooksContent />
      </Suspense>
    </section>
  );
}
