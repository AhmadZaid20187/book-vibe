import Link from "next/link";

export default function EmptyState({ title, message }) {
  return (
    <div className="flex flex-col items-center rounded-3xl bg-soft px-6 py-16 text-center">
      <h3 className="font-heading text-2xl font-bold text-dark">{title}</h3>
      <p className="mt-3 max-w-sm text-dark/60">{message}</p>
      <Link
        href="/"
        className="mt-6 rounded-lg bg-primary px-6 py-3 font-semibold text-white transition hover:brightness-95"
      >
        Browse Books
      </Link>
    </div>
  );
}
