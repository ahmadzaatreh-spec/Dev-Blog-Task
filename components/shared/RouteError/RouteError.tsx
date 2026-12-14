"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

import Button from "../Button/Button";
import styles from "./Feedback.module.css";
import buttonStyles from "../Button/Button.module.css";

type RouteErrorProps = {
  reset?: () => void;
};

export default function RouteError({ reset }: RouteErrorProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function handleRetry() {
    startTransition(() => {
      router.refresh();
      reset?.();
    });
  }

  return (
    <section className={styles["route-state"]} role="alert">
      <h1>Unable to load this page</h1>

      <p>
        The blog service is currently unavailable.
        Please try again later.
      </p>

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