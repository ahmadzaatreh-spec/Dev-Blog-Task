import footerStyles from "./Footer.module.css";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className={footerStyles["footer"]}>
      <p>© 2026 devblog</p>

      <nav aria-label="Footer navigation">
        <Link href="/posts">Posts</Link>
        <Link href="/about">About</Link>
      </nav>
    </footer>
  );
}