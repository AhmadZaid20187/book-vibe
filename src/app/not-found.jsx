import Link from "next/link";
import { HiArrowLeft } from "react-icons/hi";

export const metadata = {
  title: "Page Not Found | Book Vibe",
};

export default function NotFound() {
  return (
    <section className="flex flex-col items-center justify-center rounded-3xl bg-soft px-6 py-16 text-center md:py-24">
      {/* 404 with a book in place of the 0 */}
      <div className="flex items-center gap-2 font-heading text-7xl font-extrabold text-dark md:text-9xl">
        <span>4</span>
        <span className="relative inline-block h-[0.85em] w-[0.6em] rounded-r-lg rounded-l-sm bg-primary shadow-xl">
          <span className="absolute inset-y-0 left-[12%] w-[6%] bg-white/40" />
          <span className="absolute left-1/2 top-1/2 h-[6%] w-[45%] -translate-x-1/3 -translate-y-1/2 bg-white/70" />
        </span>
        <span>4</span>
      </div>

      <h1 className="mt-8 font-heading text-3xl font-bold text-dark md:text-4xl">
        This page is missing from the shelf
      </h1>
      <p className="mt-4 max-w-md text-dark/60">
        The page you&apos;re looking for may have been moved, renamed, or never
        written. Let&apos;s get you back to the books.
      </p>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-4 font-bold text-white transition hover:brightness-95"
        >
          <HiArrowLeft size={20} />
          Back to Home
        </Link>
        <Link
          href="/listed-books"
          className="inline-flex items-center justify-center rounded-lg border-2 border-primary px-6 py-4 font-bold text-primary transition hover:bg-primary hover:text-white"
        >
          View Listed Books
        </Link>
      </div>
    </section>
  );
}
