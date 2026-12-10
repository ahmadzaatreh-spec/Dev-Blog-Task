"use client";

import { useEffect, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { Author, Category } from "@/lib/types";

type PostFiltersProps = {
  authors: Author[];
  categories: Category[];
};

export default function PostFilters({
  authors,
  categories,
}: PostFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const query = searchParams.get("q") ?? "";
  const category = searchParams.get("category") ?? "";
  const author = searchParams.get("author") ?? "";

  const [search, setSearch] = useState(query);
  const [selectedCategory, setSelectedCategory] = useState(category);
  const [selectedAuthor, setSelectedAuthor] = useState(author);
  const [previousParams, setPreviousParams] = useState(searchParams.toString());
  const [isPending, startTransition] = useTransition();

  const currentParams = searchParams.toString();

  if (!isPending && currentParams !== previousParams) {
    setPreviousParams(currentParams);
    setSearch(query);
    setSelectedCategory(category);
    setSelectedAuthor(author);
  }

  useEffect(() => {
    if (
      search.trim() === query &&
      selectedCategory === category &&
      selectedAuthor === author
    ) {
      return;
    }

    const timeout = window.setTimeout(() => {
      const params = new URLSearchParams();

      if (search.trim()) {
        params.set("q", search.trim());
      }

      if (selectedCategory) {
        params.set("category", selectedCategory);
      }

      if (selectedAuthor) {
        params.set("author", selectedAuthor);
      }

      const url = params.toString();

      startTransition(() => {
        router.replace(
          url ? `${pathname}?${url}` : pathname,
          { scroll: false }
        );
      });
    }, 300);

    return () => window.clearTimeout(timeout);
  }, [
    search,
    selectedCategory,
    selectedAuthor,
    query,
    category,
    author,
    pathname,
    router,
  ]);

  function clearFilters() {
    setSearch("");
    setSelectedCategory("");
    setSelectedAuthor("");

    startTransition(() => {
      router.replace(pathname, { scroll: false });
    });
  }

  const hasFilters = Boolean(
    search || selectedCategory || selectedAuthor
  );

  return (
    <section
      className="post-filters"
      aria-label="Filter posts"
    >
      <div className="search-wrapper">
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
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <select
        aria-label="Filter by category"
        value={selectedCategory}
        onChange={(event) =>
          setSelectedCategory(event.target.value)
        }
      >
        <option value="">All categories</option>

        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

      <select
        aria-label="Filter by author"
        value={selectedAuthor}
        onChange={(event) =>
          setSelectedAuthor(event.target.value)
        }
      >
        <option value="">All authors</option>

        {authors.map((author) => (
          <option key={author.id} value={author.id}>
            {author.name}
          </option>
        ))}
      </select>

      {hasFilters && (
        <button
          type="button"
          className="clear-filters"
          onClick={clearFilters}
        >
          × Clear filters
        </button>
      )}
    </section>
  );
}