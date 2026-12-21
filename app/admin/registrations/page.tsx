
import type { Metadata } from "next";
import Link from "next/link";

import { adminService } from "@/lib/api";
import { requireAdmin } from "@/lib/server/guards";
import { formatDate } from "@/lib/utils";
import type { RegistrationStatus } from "@/lib/types";

import RegistrationActions from "@/components/admin/RegistrationActions/RegistrationActions";

import styles from "@/components/admin/shared/AdminTable.module.css";

export const metadata: Metadata = {
  title: "Registration Management"
};

type PageProps = {
  searchParams: Promise<{
    status?: string;
  }>;
};

const filters = [
  "all",
  "pending",
  "confirmed",
  "rejected",
  "deleted"
] as const;

type Filter = (typeof filters)[number];

function isValidFilter(value: string): value is Filter {
  return filters.some(filter => filter === value);
}

export default async function RegistrationsPage({
  searchParams
}: PageProps) {
  await requireAdmin();

  const params = await searchParams;

  const requestedStatus = params.status ?? "all";

  const status = isValidFilter(requestedStatus)
    ? requestedStatus
    : "all";

  const registrations =
    await adminService.getRegistrations(
      status === "all"
        ? undefined
        : (status as RegistrationStatus)
    );

  return (
    <section className={styles.container}>
      <Link href="/admin" className={styles.back}>
        ← Back to dashboard
      </Link>

      <header className={styles.header}>
        <h1>Registration Requests</h1>
        <p>
          Review and manage account registration requests.
        </p>
      </header>

      <nav
        className={styles.filters}
        aria-label="Registration status filters"
      >
        {filters.map(filter => (
          <Link
            key={filter}
            href={
              filter === "all"
                ? "/admin/registrations"
                : `/admin/registrations?status=${filter}`
            }
            className={[
              styles.filter,
              status === filter ? styles.active : ""
            ].join(" ")}
            aria-current={
              status === filter ? "page" : undefined
            }
          >
            {filter}
          </Link>
        ))}
      </nav>

      <p className={styles.count} role="status">
        {registrations.length} registration request(s)
      </p>

      {registrations.length === 0 ? (
        <div className={styles.empty}>
          No registration requests found.
        </div>
      ) : (
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Email</th>
                <th scope="col">Status</th>
                <th scope="col">Submitted</th>
                <th scope="col">Reviewed</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>

            <tbody>
              {registrations.map(request => (
                <tr key={request.id}>
                  <td>{request.name}</td>

                  <td>{request.email}</td>

                  <td>
                    <span
                      className={[
                        styles.badge,
                        styles[request.status]
                      ].join(" ")}
                    >
                      {request.status}
                    </span>

                    {request.rejection_reason && (
                      <p className={styles.reason}>
                        {request.rejection_reason}
                      </p>
                    )}
                  </td>

                  <td>
                    {formatDate(request.created_at)}
                  </td>

                  <td>
                    {request.reviewed_at
                      ? formatDate(request.reviewed_at)
                      : "—"}
                  </td>

                  <td>
                    <RegistrationActions
                      key={`${request.id}-${request.status}`}
                      id={request.id}
                      status={request.status}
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
