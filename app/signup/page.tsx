
import type { Metadata } from "next";
import { redirect } from "next/navigation";

import SignupForm from "@/components/auth/SignupForm/SignupForm";
import { getCurrentUser } from "@/lib/api";

import styles from "../auth/Auth.module.css";

export const metadata: Metadata = {
  title: "Signup",
};

export default async function SignupPage() {
  const user = await getCurrentUser();

  if (user) {
    redirect("/posts");
  }

  return (
    <section className={styles.container}>
      <div className={styles.card}>

        <header className={styles.header}>
          <h1>Create an account</h1>
          <p>Join the DevBlog community.</p>
        </header>

        <SignupForm />

      </div>
    </section>
  );
}
