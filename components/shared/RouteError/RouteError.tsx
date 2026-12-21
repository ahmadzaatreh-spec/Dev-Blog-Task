"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

import Button from "../Button/Button";
import styles from "./Feedback.module.css";
import buttonStyles from "../Button/Button.module.css";

type RouteErrorProps = {
  title?: string;
  message?: string;
  reset?: () => void;
};

export default function RouteError({
  title = "Unable to load this page",
  message = "Something went wrong. Please try again later.",
  reset,
}: RouteErrorProps) {
  const router = useRouter();

  const [pending, startTransition] = useTransition();

  function handleRetry() {
    startTransition(() => {
      router.refresh();
      reset?.();
    });
  }

  return (
    <section
      className={styles["route-state"]}
      role="alert"
    >
      <h1>{title}</h1>

      <p>{message}</p>

      <Button
        className={buttonStyles["create-post-btn"]}
        disabled={pending}
        onClick={handleRetry}
      >
        {pending ? "Retrying..." : "Try again"}
      </Button>
    </section>
  );
}