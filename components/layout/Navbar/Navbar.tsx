"use client";

import navbarStyles from "./Navbar.module.css";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const isPosts = pathname.startsWith("/posts");
  const isAbout = pathname.startsWith("/about");

  return (
    <header className={navbarStyles["navbar"]}>
      <Link href="/posts" className={navbarStyles["logo"]}>
        dev<span>blog</span>
      </Link>

      <nav aria-label="Main navigation">
        <Link
          href="/posts"
          className={isPosts ? [navbarStyles["nav-link"], navbarStyles["active"]].join(" ") : navbarStyles["nav-link"]}
          aria-current={isPosts ? "page" : undefined}
        >
          Posts
        </Link>

        <Link
          href="/about"
          className={isAbout ? [navbarStyles["nav-link"], navbarStyles["active"]].join(" ") : navbarStyles["nav-link"]}
          aria-current={isAbout ? "page" : undefined}
        >
          About
        </Link>
      </nav>
    </header>
  );
}