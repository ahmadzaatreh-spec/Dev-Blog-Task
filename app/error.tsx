"use client";

import RouteError from "@/components/shared/RouteError/RouteError";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({
  reset,
}: ErrorPageProps) {
  return (
    <RouteError
      title="Something went wrong"
      message="We couldn't load this page. Please try again later."
      reset={reset}
    />
  );
}