"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLink({ href, children, onClick }) {
  const pathname = usePathname();
  // const isActive = pathname;
  const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`rounded-lg border px-4 py-2 text-[15px] transition-colors ${
        isActive
          ? "border-primary font-semibold text-primary"
          : "border-transparent text-dark/80 hover:text-primary"
      }`}
    >
      {children}
    </Link>
  );
}
