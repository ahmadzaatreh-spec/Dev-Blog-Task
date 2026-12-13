import type { Metadata } from "next";

import PostGrid from "@/components/PostGrid";
import PostFilters from "@/components/PostFilters";
import Pagination from "@/components/Pagination";
import CreatePostDialog from "@/components/CreatePostDialog";


import {
  getPosts,
  getAuthors,
  getCategories
} from "@/lib/api";

export const metadata: Metadata = {
  title: "Posts"
};

export const dynamic = "force-dynamic";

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

  const [result, authors, categories] = await Promise.all([
    getPosts({
      ...filters,
      page
    }),
    getAuthors(),
    getCategories()
  ]);

  const start =
    result.total === 0
      ? 0
      : (result.page - 1) * result.pageSize + 1;

  const end = Math.min(
    result.page * result.pageSize,
    result.total
  );

  return (
    <section className="posts-page">
      <div className="posts-header">
        <h1 className="page-title">Posts</h1>

        <CreatePostDialog
          authors={authors}
          categories={categories}
        />
      </div>

      <PostFilters
        authors={authors}
        categories={categories}
      />

      <PostGrid
        posts={result.posts}
        authors={authors}
      />

      <div className="posts-bottom">
        <p className="posts-count" role="status">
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