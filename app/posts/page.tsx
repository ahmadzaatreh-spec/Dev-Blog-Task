
import type { Metadata } from "next";

import PostGrid from "@/components/posts/PostGrid/PostGrid";
import PostFilters from "@/components/posts/PostFilters/PostFilters";
import Pagination from "@/components/posts/Pagination/Pagination";
import CreatePostDialog from "@/components/posts/CreatePostDialog/CreatePostDialog";
import RouteError from "@/components/shared/RouteError/RouteError";

import { blogService } from "@/lib/api";
import { loadPostsPage } from "@/lib/server/blog-service";
import { requireUser } from "@/lib/server/guards";

import styles from "./Posts.module.css";

export const metadata: Metadata = {
  title: "Posts"
};

type PostsPageProps = {
  searchParams: Promise<{
    q?: string;
    category?: string;
    author?: string;
    page?: string;
  }>;
};

export default async function PostsPage({
  searchParams
}: PostsPageProps) {
  const user = await requireUser();

  const params = await searchParams;

  const requestedPage = Number(params.page ?? "1");

  const page =
    Number.isSafeInteger(requestedPage) && requestedPage > 0
      ? requestedPage
      : 1;

  const filters = {
    q: params.q ?? "",
    category: params.category ?? "",
    author: params.author ?? ""
  };

  let data: Awaited<ReturnType<typeof loadPostsPage>>;

  try {
    data = await loadPostsPage(blogService, {
      ...filters,
      page
    });
  } catch {
    return <RouteError />;
  }

  const { result, authors, categories } = data;

  const start =
    result.total === 0
      ? 0
      : (result.page - 1) * result.pageSize + 1;

  const end = Math.min(
    result.page * result.pageSize,
    result.total
  );

  return (
    <section className={styles["posts-page"]}>
      <div className={styles["posts-header"]}>
        <h1 className={styles["page-title"]}>
          Posts
        </h1>

        {user.role === "admin" && (
          <CreatePostDialog
            authors={authors}
            categories={categories}
          />
        )}
      </div>

      <PostFilters
        authors={authors}
        categories={categories}
      />

      <PostGrid
        posts={result.posts}
        authors={authors}
      />

      <div className={styles["posts-bottom"]}>
        <p className={styles["posts-count"]} role="status">
          Showing {start}–{end} of {result.total} posts
        </p>

        <Pagination
          currentPage={result.page}
          totalPages={result.totalPages}
          filters={filters}
        />
      </div>
    </section>
  );
}
