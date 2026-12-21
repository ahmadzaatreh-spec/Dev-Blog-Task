
import type { Metadata } from "next";
import { redirect } from "next/navigation";

import LoginForm from "@/components/auth/LoginForm/LoginForm";
import { getCurrentUser } from "@/lib/api";

import styles from "../auth/Auth.module.css";

export const metadata: Metadata = {
  title: "Login",
};

export default async function LoginPage() {
  const user = await getCurrentUser();

  if (user) {
    redirect("/posts");
  }

  return (
    <section className={styles.container}>
      <div className={styles.card}>

        <header className={styles.header}>
          <h1>Welcome back</h1>
          <p>Sign in to your DevBlog account.</p>
        </header>

        <LoginForm />

      </div>
    </section>
  );
}
