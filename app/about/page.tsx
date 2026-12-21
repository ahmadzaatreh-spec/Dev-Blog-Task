import type { Metadata } from "next";
import Link from "next/link";

import AuthorAvatar from "@/components/shared/AuthorAvatar/AuthorAvatar";
import AboutDetailsToggle from "@/components/about/AboutDetailsToggle/AboutDetailsToggle";
import RouteError from "@/components/shared/RouteError/RouteError";

import {
  getAuthors,
  getPosts,
  getCategories,
  getCurrentUser
} from "@/lib/api";

import styles from "./About.module.css";

export const metadata: Metadata = {
  title: "About"
};

async function loadAboutData() {
  const [authors, posts, categories] = await Promise.all([
    getAuthors(),
    getPosts(),
    getCategories()
  ]);

  return { authors, posts, categories };
}

export default async function AboutPage() {
  const user = await getCurrentUser().catch(() => null);

  if (!user) {
    return (
      <article className={styles["about-card"]}>
        <p className={styles["about-description"]}>
          devblog is a small blog where our team shares
          what we learn about CSS, React, TypeScript,
          testing and performance.
        </p>

        <p>Log in to explore our team and blog statistics.</p>

        <Link href="/login">Log in</Link>
      </article>
    );
  }

  let data: Awaited<ReturnType<typeof loadAboutData>>;

  try {
    data = await loadAboutData();
  } catch {
    return <RouteError />;
  }

  const { authors, posts, categories } = data;

  return (
    <article className={styles["about-card"]}>
      <p className={styles["about-description"]}>
        devblog is a small blog where our team shares
        what we learn about CSS, React, TypeScript,
        testing and performance.
      </p>

      <section className={styles["team-section"]}>
        <h2>The team</h2>

        <div className={styles["team-grid"]}>
          {authors.map(author => (
            <div
              key={author.id}
              className={styles["team-member"]}
            >
              <AuthorAvatar author={author} />

              <div className={styles["author-info"]}>
                <span className={styles["author-name"]}>
                  {author.name}
                </span>

                <span className={styles["author-post-count"]}>
                  {author.total_posts}{" "}
                  {author.total_posts === 1 ? "post" : "posts"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <AboutDetailsToggle
        postsCount={posts.total}
        authorsCount={authors.length}
        categoriesCount={categories.length}
      />
    </article>
  );
}