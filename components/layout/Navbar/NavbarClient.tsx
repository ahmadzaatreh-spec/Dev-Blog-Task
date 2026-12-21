
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import LogoutButton from "@/components/auth/LogoutButton/LogoutButton";
import type { Role } from "@/lib/types";

import styles from "./Navbar.module.css";

type NavbarClientProps = {
  role: Role | null;
};

export default function NavbarClient({
  role
}: NavbarClientProps) {
  const pathname = usePathname();

  const isAuthenticated = role !== null;
  const isAdmin = role === "admin";

  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },

    ...(isAuthenticated
      ? [{ href: "/posts", label: "Posts" }]
      : []),

    ...(isAdmin
      ? [{ href: "/admin", label: "Admin" }]
      : []),

    ...(isAuthenticated
      ? [{ href: "/profile", label: "Profile" }]
      : [])
  ];

  return (
    <header className={styles.navbar}>
      <Link href="/" className={styles.logo}>
        dev<span>blog</span>
      </Link>

      <nav aria-label="Main navigation">
        {links.map(({ href, label }) => {
          const isActive =
            pathname === href ||
            (href !== "/" &&
              pathname.startsWith(`${href}/`));

          return (
            <Link
              key={href}
              href={href}
              className={[
                styles["nav-link"],
                isActive ? styles.active : ""
              ].join(" ")}
              aria-current={
                isActive ? "page" : undefined
              }
            >
              {label}
            </Link>
          );
        })}

        {isAuthenticated ? (
          <LogoutButton />
        ) : (
          <>
            <Link
              href="/login"
              className={styles["nav-link"]}
              aria-current={
                pathname === "/login"
                  ? "page"
                  : undefined
              }
            >
              Login
            </Link>

            <Link
              href="/signup"
              className={styles["signup-link"]}
              aria-current={
                pathname === "/signup"
                  ? "page"
                  : undefined
              }
            >
              Signup
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}
