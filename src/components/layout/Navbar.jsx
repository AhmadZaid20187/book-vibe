"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { HiMenu, HiX } from "react-icons/hi";
import NavLink from "./NavLink";
import { navLinks } from "./navLinks";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="px-4">
      <nav className="flex items-center justify-between py-6 md:py-8">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold tracking-tight text-dark">
          Book Vibe
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-4 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Suspense fallback={null}>
                <NavLink href={link.href}>{link.label}</NavLink>
              </Suspense>
            </li>
          ))}
        </ul>

        {/* Desktop buttons */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/signin"
            className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:brightness-95"
          >
            Sign In
          </Link>
          <Link
            href="/signup"
            className="rounded-lg bg-secondary px-6 py-3 text-sm font-semibold text-white transition hover:brightness-95"
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="rounded-lg p-2 text-dark transition hover:text-primary md:hidden"
        >
          {open ? <HiX size={28} /> : <HiMenu size={28} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="mb-4 rounded-2xl bg-soft p-4 md:hidden">
          <ul className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <li key={link.href} className="flex">
                <Suspense fallback={null}>
                  <NavLink href={link.href} onClick={() => setOpen(false)}>
                    {link.label}
                  </NavLink>
                </Suspense>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex gap-3">
            <Link
              href="/signin"
              onClick={() => setOpen(false)}
              className="flex-1 rounded-lg bg-primary py-3 text-center text-sm font-semibold text-white"
            >
              Sign In
            </Link>
            <Link
              href="/signup"
              onClick={() => setOpen(false)}
              className="flex-1 rounded-lg bg-secondary py-3 text-center text-sm font-semibold text-white"
            >
              Sign Up
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
