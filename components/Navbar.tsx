"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const isPosts = pathname.startsWith("/posts");
  const isAbout = pathname.startsWith("/about");

  return (
    <header className="navbar">
      <Link href="/posts" className="logo">
        dev<span>blog</span>
      </Link>

      <nav aria-label="Main navigation">
        <Link
          href="/posts"
          className={isPosts ? "nav-link active" : "nav-link"}
          aria-current={isPosts ? "page" : undefined}
        >
          Posts
        </Link>

        <Link
          href="/about"
          className={isAbout ? "nav-link active" : "nav-link"}
          aria-current={isAbout ? "page" : undefined}
        >
          About
        </Link>
      </nav>
    </header>
  );
}