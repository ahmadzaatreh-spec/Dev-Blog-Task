"use client";

import RouteError from "@/components/shared/RouteError/RouteError";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function AboutError({
  reset,
}: ErrorPageProps) {
  return (
    <RouteError
      title="Unable to load the about page"
      message="We couldn't retrieve the blog information. Please try again later."
      reset={reset}
    />
  );
}