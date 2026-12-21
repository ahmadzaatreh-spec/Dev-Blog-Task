
import type { Metadata } from "next";
import Link from "next/link";

import { adminService } from "@/lib/api";
import { requireAdmin } from "@/lib/server/guards";
import { formatDate } from "@/lib/utils";

import UserActions from "@/components/admin/UserActions/UserActions";

import styles from "@/components/admin/shared/AdminTable.module.css";

export const metadata: Metadata = {
  title: "User Management"
};

type PageProps = {
  searchParams: Promise<{
    is_active?: string;
  }>;
};

const filters = [
  {
    label: "All users",
    value: "all",
    href: "/admin/users"
  },
  {
    label: "Active",
    value: "true",
    href: "/admin/users?is_active=true"
  },
  {
    label: "Inactive",
    value: "false",
    href: "/admin/users?is_active=false"
  }
];

export default async function UsersPage({
  searchParams
}: PageProps) {
  const admin = await requireAdmin();

  const params = await searchParams;

  const isActive =
    params.is_active === "true"
      ? true
      : params.is_active === "false"
        ? false
        : undefined;

  const selectedFilter =
    isActive === undefined
      ? "all"
      : String(isActive);

  const users = await adminService.getUsers(isActive);

  return (
    <section className={styles.container}>
      <Link href="/admin" className={styles.back}>
        ← Back to dashboard
      </Link>

      <header className={styles.header}>
        <h1>User Management</h1>
        <p>
          Manage user accounts, roles and permissions.
        </p>
      </header>

      <nav
        className={styles.filters}
        aria-label="User status filters"
      >
        {filters.map(filter => (
          <Link
            key={filter.value}
            href={filter.href}
            className={[
              styles.filter,
              selectedFilter === filter.value
                ? styles.selected
                : ""
            ].join(" ")}
            aria-current={
              selectedFilter === filter.value
                ? "page"
                : undefined
            }
          >
            {filter.label}
          </Link>
        ))}
      </nav>

      <p className={styles.count} role="status">
        {users.length} user(s) found
      </p>

      {users.length === 0 ? (
        <div className={styles.empty}>
          No users found.
        </div>
      ) : (
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Email</th>
                <th scope="col">Role</th>
                <th scope="col">Status</th>
                <th scope="col">Created</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>

            <tbody>
              {users.map(user => (
                <tr key={user.id}>
                  <td>
                    <strong>{user.name}</strong>

                    {user.id === admin.id && (
                      <span className={styles.you}>
                        You
                      </span>
                    )}
                  </td>

                  <td>{user.email}</td>

                  <td>
                    <span
                      className={[
                        styles.badge,
                        styles[user.role]
                      ].join(" ")}
                    >
                      {user.role === "admin"
                        ? "Administrator"
                        : "User"}
                    </span>
                  </td>

                  <td>
                    <span
                      className={[
                        styles.badge,
                        user.is_active
                          ? styles.active
                          : styles.inactive
                      ].join(" ")}
                    >
                      {user.is_active
                        ? "Active"
                        : "Inactive"}
                    </span>
                  </td>

                  <td>
                    {formatDate(user.created_at)}
                  </td>

                  <td>
                    <UserActions
                      key={[
                        user.id,
                        user.name,
                        user.email,
                        user.role,
                        user.is_active
                      ].join("-")}
                      user={user}
                      currentAdminId={admin.id}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
