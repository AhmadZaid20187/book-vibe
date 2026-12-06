import Image from "next/image";
import BookTags from "./BookTags";
import BookActions from "./BookActions";

export default function BookDetails({ book }) {
  const {
    bookId,
    bookName,
    author,
    image,
    review,
    totalPages,
    rating,
    category,
    tags,
    publisher,
    yearOfPublishing,
  } = book;

  const stats = [
    { label: "Number of Pages", value: totalPages },
    { label: "Publisher", value: publisher },
    { label: "Year of Publishing", value: yearOfPublishing },
    { label: "Rating", value: rating },
  ];

  return (
    <section className="grid gap-8 lg:grid-cols-2 lg:gap-12">
      {/* Cover */}
      <div className="flex items-center justify-center rounded-3xl bg-soft p-10 lg:p-16">
        <Image
          src={image}
          alt={bookName}
          width={360}
          height={480}
          priority
          className="h-auto max-h-[480px] w-auto object-contain drop-shadow-xl"
        />
      </div>

      {/* Info */}
      <div>
        <h1 className="font-heading text-4xl font-bold text-dark md:text-5xl">
          {bookName}
        </h1>
        <p className="mt-4 text-lg font-medium text-dark/80">By : {author}</p>

        <p className="mt-6 border-y border-dark/15 py-4 text-lg font-medium text-dark/80">
          {category}
        </p>

        <p className="mt-6 leading-relaxed text-dark/70">
          <span className="font-bold text-dark">Review : </span>
          {review}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-4 border-b border-dark/15 pb-6">
          <span className="font-bold text-dark">Tag</span>
          <BookTags tags={tags} />
        </div>

        <dl className="mt-6 grid max-w-md grid-cols-[auto_1fr] gap-x-10 gap-y-3">
          {stats.map(({ label, value }) => (
            <div key={label} className="contents">
              <dt className="text-dark/70">{label} :</dt>
              <dd className="font-semibold text-dark">{value}</dd>
            </div>
          ))}
        </dl>

        <BookActions bookId={bookId} bookName={bookName} />
      </div>
    </section>
  );
}
