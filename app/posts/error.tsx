"use client";

import RouteError from "@/components/shared/RouteError/RouteError";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function PostsError({
  reset,
}: ErrorPageProps) {
  return (
    <RouteError
      title="Unable to load posts"
      message="Posts are temporarily unavailable. Please try again later."
      reset={reset}
    />
  );
}