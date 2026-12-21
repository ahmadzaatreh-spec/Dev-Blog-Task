
import type { Metadata } from "next";
import Link from "next/link";

import { requireAdmin } from "@/lib/server/guards";
import { adminService, blogService } from "@/lib/api";

import styles from "./Admin.module.css";

export const metadata: Metadata = {
  title: "Admin Dashboard"
};

export default async function AdminPage() {
  const admin = await requireAdmin();

  const [users, registrations, posts] = await Promise.all([
    adminService.getUsers(),
    adminService.getRegistrations("pending"),
    blogService.getPosts({ page: 1 })
  ]);

  const activeUsers = users.filter(
    user => user.is_active
  ).length;

  const inactiveUsers = users.filter(
    user => !user.is_active
  ).length;

  const stats = [
    {
      label: "Total users",
      value: users.length,
      href: "/admin/users"
    },
    {
      label: "Active accounts",
      value: activeUsers,
      href: "/admin/users?is_active=true"
    },
    {
      label: "Inactive accounts",
      value: inactiveUsers,
      href: "/admin/users?is_active=false"
    },
    {
      label: "Pending registrations",
      value: registrations.length,
      href: "/admin/registrations?status=pending"
    },
    {
      label: "Total posts",
      value: posts.total,
      href: "/admin/posts"
    }
  ];

  const sections = [
    {
      title: "Registration requests",
      description:
        "Review, approve, reject and delete registration requests.",
      href: "/admin/registrations",
      action: "Manage registrations"
    },
    {
      title: "User management",
      description:
        "Manage accounts, roles, account status and sessions.",
      href: "/admin/users",
      action: "Manage users"
    },
    {
      title: "Post management",
      description:
        "Create, edit and delete published posts.",
      href: "/admin/posts",
      action: "Manage posts"
    }
  ];

  return (
    <section className={styles.container}>
      <header className={styles.header}>
        <h1>Admin Dashboard</h1>
        <p>Welcome back, {admin.name}.</p>
      </header>

      <div className={styles.stats}>
        {stats.map(stat => (
          <Link
            key={stat.label}
            href={stat.href}
            className={styles.statCard}
          >
            <span>{stat.label}</span>
            <strong>{stat.value}</strong>
          </Link>
        ))}
      </div>

      <h2 className={styles.sectionTitle}>
        Management
      </h2>

      <div className={styles.sections}>
        {sections.map(section => (
          <article
            key={section.title}
            className={styles.sectionCard}
          >
            <h3>{section.title}</h3>
            <p>{section.description}</p>

            <Link
              href={section.href}
              className={styles.link}
            >
              {section.action} →
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
