
"use client";

import { useActionState } from "react";
import Link from "next/link";

import { signupAction } from "@/app/auth/actions";

import styles from "../AuthForm.module.css";

export default function SignupForm() {
  const [state, formAction, isPending] = useActionState(
    signupAction,
    {}
  );

  if (state.success) {
    return (
      <div className={styles.successContainer}>
        <h2>Registration submitted</h2>

        <p role="status">{state.success}</p>

        <p>
          You can sign in once an administrator
          approves your account.
        </p>

        <Link href="/login" className={styles.button}>
          Back to login
        </Link>
      </div>
    );
  }

  return (
    <form action={formAction} className={styles.form}>

      {state.error && (
        <p className={styles.error} role="alert">
          {state.error}
        </p>
      )}

      <div className={styles.field}>
        <label htmlFor="name">Full name</label>

        <input
          id="name"
          name="name"
          type="text"
          placeholder="Enter your full name"
          autoComplete="name"
          minLength={2}
          maxLength={100}
          required
        />
      </div>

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
          placeholder="At least 8 characters"
          autoComplete="new-password"
          minLength={8}
          maxLength={128}
          required
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="confirmPassword">
          Confirm password
        </label>

        <input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          placeholder="Confirm your password"
          autoComplete="new-password"
          minLength={8}
          maxLength={128}
          required
        />
      </div>

      <p className={styles.notice}>
        Your account must be approved by an
        administrator before you can sign in.
      </p>

      <button
        type="submit"
        className={styles.button}
        disabled={isPending}
      >
        {isPending
          ? "Submitting request..."
          : "Create account"}
      </button>

      <p className={styles.footer}>
        Already have an account?{" "}
        <Link href="/login">Sign in</Link>
      </p>

    </form>
  );
}
