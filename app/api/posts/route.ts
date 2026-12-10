import { NextRequest, NextResponse } from "next/server";
import { posts } from "@/lib/mock-data";

const PAGE_SIZE = 6;

export function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;

  const query = params.get("q")?.trim().toLowerCase() ?? "";
  const category = params.get("category") ?? "";
  const author = params.get("author") ?? "";

  const requestedPage = Number(params.get("page") ?? "1");

  const page = Number.isSafeInteger(requestedPage)
    && requestedPage > 0
    ? requestedPage
    : 1;

  const filteredPosts = posts.filter(post => {
    const matchesSearch =
      post.title.toLowerCase().includes(query);

    const matchesCategory =
      !category || post.category === category;

    const matchesAuthor =
      !author || String(post.authorId) === author;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesAuthor
    );
  });

  const total = filteredPosts.length;
  const totalPages = Math.ceil(total / PAGE_SIZE);

  const currentPage = Math.min(
    page,
    Math.max(1, totalPages)
  );

  const start = (currentPage - 1) * PAGE_SIZE;

  const paginatedPosts = filteredPosts.slice(
    start,
    start + PAGE_SIZE
  );

  return NextResponse.json({
    posts: paginatedPosts,
    total,
    page: currentPage,
    pageSize: PAGE_SIZE,
    totalPages
  });
}