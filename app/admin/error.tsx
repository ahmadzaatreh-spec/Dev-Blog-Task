"use client";

import RouteError from "@/components/shared/RouteError/RouteError";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function AdminError({
  reset,
}: ErrorPageProps) {
  return (
    <RouteError
      title="Unable to load the admin panel"
      message="The administration service is temporarily unavailable. Please try again later."
      reset={reset}
    />
  );
}