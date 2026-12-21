
"use client";

import { useActionState } from "react";
import Link from "next/link";

import { loginAction } from "@/app/auth/actions";

import styles from "../AuthForm.module.css";

export default function LoginForm() {
  const [state, formAction, isPending] = useActionState(
    loginAction,
    {}
  );

  return (
    <form action={formAction} className={styles.form}>

      {state.error && (
        <p className={styles.error} role="alert">
          {state.error}
        </p>
      )}

      <div className={styles.field}>
        <label htmlFor="email">Email address</label>

        <input
          id="email"
          name="email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          maxLength={255}
          required
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="password">Password</label>

        <input
          id="password"
          name="password"
          type="password"
          placeholder="Enter your password"
          autoComplete="current-password"
          maxLength={128}
          required
        />
      </div>

      <button
        type="submit"
        className={styles.button}
        disabled={isPending}
      >
        {isPending ? "Signing in..." : "Sign in"}
      </button>

      <p className={styles.footer}>
        Don&apos;t have an account?{" "}
        <Link href="/signup">Create an account</Link>
      </p>

    </form>
  );
}
