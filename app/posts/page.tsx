import type { Metadata } from "next";

import PostGrid from "@/components/PostGrid";

import {
  getPosts,
  getAuthors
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

  const [result, authors] = await Promise.all([
    getPosts({
      q: params.q,
      category: params.category,
      author: params.author,
      page
    }),
    getAuthors()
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
      <h1 className="page-title">Posts</h1>

      <PostGrid
        posts={result.posts}
        authors={authors}
      />

      <div className="posts-bottom">
        <p className="posts-count">
          Showing {start}–{end} of {result.total} posts
        </p>
      </div>
    </section>
  );
}