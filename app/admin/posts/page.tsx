
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { blogService } from "@/lib/api";
import { requireAdmin } from "@/lib/server/guards";
import { formatDate } from "@/lib/utils";

import CreatePostDialog from "@/components/posts/CreatePostDialog/CreatePostDialog";
import PostActions from "@/components/admin/PostActions/PostActions";

import styles from "./AdminPosts.module.css";

export const metadata: Metadata = {
  title: "Post Management"
};

type PageProps = {
  searchParams: Promise<{
    q?: string;
    category?: string;
    author?: string;
    page?: string;
  }>;
};

export default async function AdminPostsPage({
  searchParams
}: PageProps) {
  await requireAdmin();

  const params = await searchParams;

  const q =
    typeof params.q === "string" ? params.q : "";

  const category =
    typeof params.category === "string"
      ? params.category
      : "";

  const author =
    typeof params.author === "string" &&
    Number.isSafeInteger(Number(params.author)) &&
    Number(params.author) > 0
      ? params.author
      : "";

  const requestedPage = Number(params.page ?? 1);

  const page =
    Number.isSafeInteger(requestedPage) &&
    requestedPage > 0
      ? requestedPage
      : 1;

  const [result, authors, categories] =
    await Promise.all([
      blogService.getPosts({
        q,
        category,
        author,
        page
      }),
      blogService.getAuthors(),
      blogService.getCategories()
    ]);

  const totalPages = Math.max(1, result.totalPages);

  function pageHref(targetPage: number) {
    const query = new URLSearchParams();

    if (q) query.set("q", q);
    if (category) query.set("category", category);
    if (author) query.set("author", author);

    query.set("page", String(targetPage));

    return `/admin/posts?${query.toString()}`;
  }

  if (page > totalPages) {
    redirect(pageHref(totalPages));
  }

  return (
    <section className={styles.container}>
      <Link href="/admin" className={styles.back}>
        ← Back to dashboard
      </Link>

      <header className={styles.header}>
        <div>
          <h1>Post Management</h1>
          <p>Create, edit and delete blog posts.</p>
        </div>

        <CreatePostDialog
          authors={authors}
          categories={categories}
        />
      </header>

      <form
        action="/admin/posts"
        method="GET"
        className={styles.filters}
      >
        <label className={styles.field}>
          Search

          <input
            type="search"
            name="q"
            defaultValue={q}
            placeholder="Search posts..."
          />
        </label>

        <label className={styles.field}>
          Category

          <select
            name="category"
            defaultValue={category}
          >
            <option value="">All categories</option>

            {categories.map(item => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label className={styles.field}>
          Author

          <select name="author" defaultValue={author}>
            <option value="">All authors</option>

            {authors.map(item => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </label>

        <button
          type="submit"
          className={styles.apply}
        >
          Apply filters
        </button>

        <Link
          href="/admin/posts"
          className={styles.clear}
        >
          Clear filters
        </Link>
      </form>

      <p className={styles.count} role="status">
        {result.total} post(s) found
      </p>

      {result.posts.length === 0 ? (
        <div className={styles.empty}>
          No posts found.
        </div>
      ) : (
        <div className={styles.posts}>
          {result.posts.map(post => {
            const postAuthor = authors.find(
              item => item.id === post.authorId
            );

            return (
              <article
                key={post.id}
                className={styles.card}
              >
                <div className={styles.postHeader}>
                  <span className={styles.category}>
                    {post.category}
                  </span>

                  <time dateTime={post.createdAt}>
                    {formatDate(post.createdAt)}
                  </time>
                </div>

                <h2>{post.title}</h2>

                <p className={styles.author}>
                  By {postAuthor?.name ?? "Unknown author"}
                </p>

                <p className={styles.body}>
                  {post.body}
                </p>

                <Link
                  href={`/posts/${post.id}`}
                  className={styles.view}
                >
                  View post →
                </Link>

                <PostActions
                  key={JSON.stringify(post)}
                  post={post}
                  authors={authors}
                  categories={categories}
                />
              </article>
            );
          })}
        </div>
      )}

      {totalPages > 1 && (
        <nav
          className={styles.pagination}
          aria-label="Post pagination"
        >
          {page > 1 && (
            <Link href={pageHref(page - 1)}>
              Previous
            </Link>
          )}

          <span>
            Page {page} of {totalPages}
          </span>

          {page < totalPages && (
            <Link href={pageHref(page + 1)}>
              Next
            </Link>
          )}
        </nav>
      )}
    </section>
  );
}
