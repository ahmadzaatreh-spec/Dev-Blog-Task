import detailsStyles from "./Details.module.css";
import Link from "next/link";

export default function PostNotFound() {
  return (
    <section className={detailsStyles["not-found-page"]}>
      <h1>Post not found</h1>

      <p>The requested post could not be found.</p>

      <Link href="/posts" className={detailsStyles["back-link"]}>
        ← Back to posts
      </Link>
    </section>
  );
}