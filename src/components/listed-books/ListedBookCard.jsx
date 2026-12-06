import Image from "next/image";
import Link from "next/link";
import {
  HiOutlineCalendar,
  HiOutlineDocumentText,
  HiOutlineUsers,
} from "react-icons/hi";
import BookTags from "@/components/Books/BookTags";

export default function ListedBookCard({ book }) {
  const {
    bookId,
    bookName,
    author,
    image,
    totalPages,
    rating,
    category,
    tags,
    publisher,
    yearOfPublishing,
  } = book;

  return (
    <article className="flex flex-col gap-6 rounded-2xl border border-dark/15 p-6 md:flex-row">
      {/* Cover */}
      <div className="flex shrink-0 items-center justify-center rounded-2xl bg-soft p-8 md:w-56">
        <Image
          src={image}
          alt={bookName}
          width={130}
          height={170}
          className="h-44 w-auto object-contain"
        />
      </div>

      {/* Info */}
      <div className="flex-1">
        <h3 className="font-heading text-2xl font-bold text-dark">
          {bookName}
        </h3>
        <p className="mt-3 font-medium text-dark/80">By : {author}</p>

        <div className="mt-4 flex flex-wrap items-center gap-4">
          <span className="font-bold text-dark">Tag</span>
          <BookTags tags={tags} />
          <span className="flex items-center gap-1.5 text-dark/70">
            <HiOutlineCalendar size={20} />
            Year of Publishing: {yearOfPublishing}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-dark/70">
          <span className="flex items-center gap-1.5">
            <HiOutlineUsers size={20} />
            Publisher: {publisher}
          </span>
          <span className="flex items-center gap-1.5">
            <HiOutlineDocumentText size={20} />
            Page {totalPages}
          </span>
        </div>

        <hr className="my-5 border-dark/15" />

        <div className="flex flex-wrap gap-3">
          <span className="rounded-full bg-secondary/15 px-5 py-2 text-sm font-medium text-secondary">
            Category: {category}
          </span>
          <span className="rounded-full bg-amber-100 px-5 py-2 text-sm font-medium text-amber-600">
            Rating: {rating}
          </span>
          <Link
            href={`/book/${bookId}`}
            className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-white transition hover:brightness-95"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
