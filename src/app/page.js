import Banner from "@/components/home/Banner";
import BooksSection from "@/components/home/BooksSection";
import { Suspense } from "react";

export default function Home() {
  return (
    <div>
      <Banner />
      <Suspense fallback={<p className="mt-24 text-center">Loading books...</p>}>
        <BooksSection />
      </Suspense>
    </div>
  );
}
