import { Suspense, use } from "react";
import PagesChart from "@/components/pages-to-read/PagesChart";
import { getAllBooks } from "@/components/lib/getAllBooks";

export const metadata = {
  title: "Pages to Read | Book Vibe",
};

function PagesChartContent() {
  const books = use(getAllBooks());
  return <PagesChart books={books} />;
}

export default function PagesToReadPage() {
  return (
    <section>
      <h1 className="mb-8 rounded-2xl bg-soft py-6 text-center font-heading text-3xl font-bold text-dark">
        Pages to Read
      </h1>

      <Suspense
        fallback={<p className="text-center text-dark/60">Loading chart...</p>}
      >
        <PagesChartContent />
      </Suspense>
    </section>
  );
}
