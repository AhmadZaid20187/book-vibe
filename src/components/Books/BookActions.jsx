"use client";

import { toast } from "react-toastify";
import { addToRead, addToWishlist } from "@/components/lib/localStorage";

export default function BookActions({ bookId, bookName }) {
  const handleRead = () => {
    const result = addToRead(bookId);

    if (result === "already-read") {
      toast.error("You have already read this book");
    } else {
      toast.success(`"${bookName}" added to your Read list`);
    }
  };

  const handleWishlist = () => {
    const result = addToWishlist(bookId);

    if (result === "already-read") {
      toast.error("You have already read this book");
    } else if (result === "already-wishlist") {
      toast.error("This book is already in your Wishlist");
    } else {
      toast.success(`"${bookName}" added to your Wishlist`);
    }
  };

  return (
    <div className="mt-8 flex flex-wrap gap-4">
      <button
        onClick={handleRead}
        className="rounded-lg border-2 border-dark/20 px-7 py-3 text-lg font-semibold text-dark transition hover:border-primary hover:text-primary"
      >
        Read
      </button>
      <button
        onClick={handleWishlist}
        className="rounded-lg bg-secondary px-7 py-3 text-lg font-semibold text-white transition hover:brightness-95"
      >
        Wishlist
      </button>
    </div>
  );
}
