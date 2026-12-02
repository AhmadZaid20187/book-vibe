import Image from "next/image";
import Link from "next/link";

export default function Banner() {
  return (
    <section className="bg-gray-100 flex flex-col-reverse items-center gap-10 rounded-3xl bg-soft px-6 py-12 md:flex-row md:justify-between md:px-16 md:py-20 lg:px-28">
      <div className="text-center md:text-left">
        <h1 className="font-heading text-4xl font-bold leading-tight text-dark md:text-5xl md:leading-[1.4]">
          Books to freshen up
          <br className="hidden md:block" /> your bookshelf
        </h1>
        <Link
          href="/listed-books"
          className="mt-8 inline-block rounded-lg bg-primary px-6 py-4 text-lg font-bold text-white transition hover:brightness-95 md:mt-12"
        >
          View The List
        </Link>
      </div>

      <Image
        src="/assets/banner.png"
        alt="Featured book"
        width={320}
        height={400}
        priority
        className="rounded-xl h-auto w-48 drop-shadow-2xl md:w-64"
      />
    </section>
  );
}
