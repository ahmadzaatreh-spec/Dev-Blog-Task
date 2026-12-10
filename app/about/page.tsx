import type { Metadata } from "next";

import AuthorAvatar from "@/components/AuthorAvatar";
import AboutDetailsToggle from "@/components/AboutDetailsToggle";

import {
  getAuthors,
  getPosts,
  getCategories
} from "@/lib/api";

export const metadata: Metadata = {
  title: "About"
};

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const [authors, posts, categories] = await Promise.all([
    getAuthors(),
    getPosts(),
    getCategories()
  ]);

  return (
    <article className="about-card">
      <p className="about-description">
        devblog is a small blog where our team shares
        what we learn about CSS, React, TypeScript,
        testing and performance.
      </p>

      <section className="team-section">
        <h2>The team</h2>

        <div className="team-grid">
          {authors.map(author => (
            <div key={author.id} className="team-member">
              <AuthorAvatar author={author} />
              <span>{author.name}</span>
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