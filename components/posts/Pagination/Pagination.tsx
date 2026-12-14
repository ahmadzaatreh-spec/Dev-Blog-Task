import paginationStyles from "./Pagination.module.css";
import Link from "next/link";

import type { PostsParams } from "@/lib/types";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  filters: PostsParams;
};

export default function Pagination({
  currentPage,
  totalPages,
  filters
}: PaginationProps) {
  const pageCount = Math.max(1, totalPages);

  function getPageUrl(page: number) {
    const params = new URLSearchParams();

    if (filters.q) {
      params.set("q", filters.q);
    }

    if (filters.category) {
      params.set("category", filters.category);
    }

    if (filters.author) {
      params.set("author", filters.author);
    }

    if (page > 1) {
      params.set("page", String(page));
    }

    const query = params.toString();

    return query ? `/posts?${query}` : "/posts";
  }

  return (
    <nav
      className={paginationStyles["pagination"]}
      aria-label="Posts pagination"
    >
      {currentPage > 1 ? (
        <Link
          href={getPageUrl(currentPage - 1)}
          className={paginationStyles["pagination-button"]}
        >
          ← Previous
        </Link>
      ) : (
        <span className={[paginationStyles["pagination-button"], paginationStyles["disabled"]].join(" ")}>
          ← Previous
        </span>
      )}

      <div className={paginationStyles["pagination-pages"]}>
        {Array.from(
          { length: pageCount },
          (_, index) => index + 1
        ).map(page => (
          <Link
            key={page}
            href={getPageUrl(page)}
            className={[paginationStyles["pagination-button"], page === currentPage ? paginationStyles["active"] : ""].join(" ")}
            aria-current={
              page === currentPage ? "page" : undefined
            }
          >
            {page}
          </Link>
        ))}
      </div>

      <span className={paginationStyles["mobile-page-number"]}>
        Page {currentPage} of {pageCount}
      </span>

      {currentPage < pageCount ? (
        <Link
          href={getPageUrl(currentPage + 1)}
          className={paginationStyles["pagination-button"]}
        >
          Next →
        </Link>
      ) : (
        <span className={[paginationStyles["pagination-button"], paginationStyles["disabled"]].join(" ")}>
          Next →
        </span>
      )}
    </nav>
  );
}