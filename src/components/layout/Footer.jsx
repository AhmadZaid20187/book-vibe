"use client";

import Link from "next/link";
import { navLinks } from "./navLinks";

const categories = ["Fiction", "Self-Help", "Romance", "Thriller", "Classic"];

export default function Footer() {
  // const year = new Date().getFullYear();

  return (
    <footer className="mt-24 bg-soft">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-4">
        {/* Brand */}
        <div className="md:col-span-2">
          <Link
            href="/"
            className="text-2xl font-bold tracking-tight text-dark"
          >
            Book Vibe
          </Link>
          <p className="mt-4 max-w-sm font-heading text-xl leading-snug text-dark/80">
            Books to freshen up your bookshelf.
          </p>
          <p className="mt-3 max-w-sm text-sm text-dark/60">
            Discover new favourites, track what you have read, and keep a
            wishlist of what comes next.
          </p>

          {/* Newsletter */}
          <form className="mt-6 flex max-w-sm overflow-hidden rounded-lg border border-dark/10 bg-white">
            <input
              type="email"
              required
              placeholder="Your email"
              className="w-full px-4 py-3 text-sm outline-none"
            />
            <button
              type="submit"
              className="bg-primary px-5 text-sm font-semibold text-white transition hover:brightness-95"
            >
              Subscribe
            </button>
          </form>
        </div>

        {/* Pages */}
        <div>
          <h3 className="text-lg font-bold text-dark">Explore</h3>
          <ul className="mt-4 space-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-dark/70 transition hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-lg font-bold text-dark">Categories</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <li
                key={cat}
                className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary"
              >
                {cat}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-dark/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm text-dark/60 md:flex-row">
          <p>© 2026 Book Vibe. All rights reserved.</p>
          <div className="flex gap-3">
            {["Facebook", "Twitter", "Instagram"].map((name) => (
              <a
                key={name}
                href="#"
                aria-label={name}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-xs font-bold text-dark transition hover:bg-primary hover:text-white"
              >
                {name[0]}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
