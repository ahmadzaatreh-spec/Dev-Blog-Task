
import type { Metadata } from "next";

import { requireUser } from "@/lib/server/guards";
import { formatDate } from "@/lib/utils";
import LogoutButton from "@/components/auth/LogoutButton/LogoutButton";

import styles from "./Profile.module.css";

export const metadata: Metadata = {
  title: "Profile"
};

export default async function ProfilePage() {
  const user = await requireUser();

  const initials = user.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(word => word.charAt(0).toUpperCase())
    .join("");

  return (
    <section className={styles.container}>
      <header className={styles.header}>
        <h1>My Profile</h1>
        <p>View your account information.</p>
      </header>

      <div className={styles.card}>
        <div className={styles.identity}>
          <div className={styles.avatar} aria-hidden="true">
            {initials}
          </div>

          <div>
            <h2>{user.name}</h2>
            <p>{user.email}</p>
          </div>
        </div>

        <dl className={styles.details}>
          <div className={styles.field}>
            <dt>Full name</dt>
            <dd>{user.name}</dd>
          </div>

          <div className={styles.field}>
            <dt>Email address</dt>
            <dd>{user.email}</dd>
          </div>

          <div className={styles.field}>
            <dt>Account role</dt>
            <dd>
              <span className={styles[user.role]}>
                {user.role === "admin"
                  ? "Administrator"
                  : "User"}
              </span>
            </dd>
          </div>

          <div className={styles.field}>
            <dt>Account status</dt>
            <dd>
              <span className={styles.status}>
                {user.is_active ? "Active" : "Inactive"}
              </span>
            </dd>
          </div>

          <div className={styles.field}>
            <dt>Member since</dt>
            <dd>{formatDate(user.created_at)}</dd>
          </div>
        </dl>

        <div className={styles.actions}>
          <LogoutButton />
        </div>
      </div>
    </section>
  );
}
