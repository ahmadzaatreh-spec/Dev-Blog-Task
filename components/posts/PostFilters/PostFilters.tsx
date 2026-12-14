"use client";

import postFiltersStyles from "./PostFilters.module.css";
import Button from "@/components/shared/Button/Button";

import { useEffect, useState } from "react";
import {
  usePathname,
  useRouter,
  useSearchParams
} from "next/navigation";

import type { Author, Category } from "@/lib/types";

type PostFiltersProps = {
  authors: Author[];
  categories: Category[];
};

export default function PostFilters({
  authors,
  categories
}: PostFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const query = searchParams.get("q") ?? "";
  const category = searchParams.get("category") ?? "";
  const author = searchParams.get("author") ?? "";

 const [search, setSearch] = useState(query);
const [previousQuery, setPreviousQuery] = useState(query);

if (query !== previousQuery) {
  setPreviousQuery(query);
  setSearch(query);
}

  useEffect(() => {
    if (search.trim() === query) return;

    const timeout = window.setTimeout(() => {
      const params = new URLSearchParams(
        searchParams.toString()
      );

      if (search.trim()) {
        params.set("q", search.trim());
      } else {
        params.delete("q");
      }

      params.delete("page");

      const url = params.toString();

      router.replace(
        url ? `${pathname}?${url}` : pathname,
        { scroll: false }
      );
    }, 300);

    return () => window.clearTimeout(timeout);
  }, [search, query, searchParams, pathname, router]);

  function updateFilter(
    name: string,
    value: string
  ) {
    const params = new URLSearchParams(
      searchParams.toString()
    );

    if (value) {
      params.set(name, value);
    } else {
      params.delete(name);
    }

    if (search.trim()) {
      params.set("q", search.trim());
    } else {
      params.delete("q");
    }

    params.delete("page");

    const url = params.toString();

    router.replace(
      url ? `${pathname}?${url}` : pathname,
      { scroll: false }
    );
  }

  function clearFilters() {
    setSearch("");
    router.replace(pathname, { scroll: false });
  }

  const hasFilters = Boolean(
    search || category || author
  );

  return (
    <section
      className={postFiltersStyles["post-filters"]}
      aria-label="Filter posts"
    >
      <div className={postFiltersStyles["search-wrapper"]}>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m16 16 5 5" />
        </svg>

        <input
          type="search"
          placeholder="Search posts by title..."
          aria-label="Search posts by title"
          value={search}
          onChange={event =>
            setSearch(event.target.value)
          }
        />
      </div>

      <select
        aria-label="Filter by category"
        value={category}
        onChange={event =>
          updateFilter("category", event.target.value)
        }
      >
        <option value="">All categories</option>

        {categories.map(category => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

      <select
        aria-label="Filter by author"
        value={author}
        onChange={event =>
          updateFilter("author", event.target.value)
        }
      >
        <option value="">All authors</option>

        {authors.map(author => (
          <option key={author.id} value={author.id}>
            {author.name}
          </option>
        ))}
      </select>

      {hasFilters && (
        <Button
          type="button"
          className={postFiltersStyles["clear-filters"]}
          onClick={clearFilters}
        >
          × Clear filters
        </Button>
      )}
    </section>
  );
}