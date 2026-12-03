import Image from "next/image";
import Link from "next/link";
import { HiOutlineStar } from "react-icons/hi";
import BookTags from "./BookTags";
// import BookTags from "./BookTags";

export default function BookCard({ book }) {
  const { bookId, bookName, author, image, rating, category, tags } = book;

  return (
    <Link
      href={`/books/${bookId}`}
      className="group flex flex-col rounded-2xl border border-dark/15 p-6 transition hover:border-primary/40 hover:shadow-lg"
    >
      {/* Cover */}
      <div className="flex h-56 items-center justify-center rounded-2xl bg-soft py-8">
        <Image
          src={image}
          alt={bookName}
          width={130}
          height={170}
          className="h-40 w-auto object-contain transition duration-300 group-hover:scale-105"
        />
      </div>

      {/* Tags */}
      <div className="mt-6">
        <BookTags tags={tags} />
      </div>

      {/* Title + author */}
      <h3 className="mt-4 font-heading text-2xl font-bold text-dark">
        {bookName}
      </h3>
      <p className="mt-4 font-medium text-dark/80">By : {author}</p>

      {/* Category + rating */}
      <div className="mt-auto flex items-center justify-between border-t border-dashed border-dark/15 pt-5">
        <span className="font-medium text-dark/80">{category}</span>
        <span className="flex items-center gap-2 font-medium text-dark/80">
          {rating.toFixed(2)}
          <HiOutlineStar size={22} />
        </span>
      </div>
    </Link>
  );
}
