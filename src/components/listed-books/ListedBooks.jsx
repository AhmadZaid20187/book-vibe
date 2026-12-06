"use client";

import { useEffect, useState } from "react";
import {
  getReadIds,
  getWishlistIds,
} from "@/components/lib/localStorage";
import EmptyState from "@/components/ui/EmptyState";
import SortDropdown from "./SortDropdown";
import ListedBookCard from "./ListedBookCard";

const tabs = [
  { key: "read", label: "Read Books" },
  { key: "wishlist", label: "Wishlist Books" },
];

export default function ListedBooks({ books }) {
  const [activeTab, setActiveTab] = useState("read");
  const [sortBy, setSortBy] = useState("");
  const [ids, setIds] = useState({ read: [], wishlist: [] });
  const [ready, setReady] = useState(false);

  // localStorage only exists in the browser, so read it after the first render
  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setIds({ read: getReadIds(), wishlist: getWishlistIds() });
      setReady(true);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const tabBooks = books.filter((book) => ids[activeTab].includes(book.bookId));

  // Copy before sorting so the original array is never changed
  const visibleBooks = sortBy
    ? [...tabBooks].sort((a, b) => b[sortBy] - a[sortBy])
    : tabBooks;

  if (!ready) return null;

  return (
    <div className="mt-8">
      <div className="flex justify-center">
        <SortDropdown value={sortBy} onChange={setSortBy} />
      </div>

      {/* Tabs */}
      <div className="mt-8 flex border-b border-dark/15" role="tablist">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            role="tab"
            aria-selected={activeTab === tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`-mb-px border-b-2 px-6 py-3 font-medium transition ${
              activeTab === tab.key
                ? "border-primary font-bold text-primary"
                : "border-transparent text-dark/60 hover:text-dark"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="mt-8 flex flex-col gap-6">
        {visibleBooks.length === 0 ? (
          <EmptyState
            title={
              activeTab === "read"
                ? "No read books yet"
                : "Your wishlist is empty"
            }
            message="Open a book and press the Read or Wishlist button to add it here."
          />
        ) : (
          visibleBooks.map((book) => (
            <ListedBookCard key={book.bookId} book={book} />
          ))
        )}
      </div>
    </div>
  );
}
