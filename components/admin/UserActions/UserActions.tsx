
"use client";

import { useActionState, useState } from "react";

import { userAction } from "@/app/admin/users/actions";
import type { User } from "@/lib/types";
import ActionButtons from "../shared/ActionButtons";
import ActionFeedback from "../shared/ActionFeedback";

import styles from "../shared/AdminActions.module.css";

type UserActionsProps = {
  user: User;
  currentAdminId: number;
};

type Action =
  | "edit"
  | "role"
  | "enable"
  | "disable"
  | "revoke";

export default function UserActions({
  user,
  currentAdminId
}: UserActionsProps) {
  const [selectedAction, setSelectedAction] =
    useState<Action | null>(null);

  const [state, formAction, isPending] =
    useActionState(userAction, {});

  const isSelf = user.id === currentAdminId;

  const accountAction = user.is_active
    ? "disable"
    : "enable";

  const messages = {
    edit: "Update account information.",
    role: "Change this user's permissions.",
    enable: "Enable this user account?",
    disable: "Disable this account and revoke its sessions?",
    revoke: "Revoke all sessions belonging to this user?"
  };

  return (
    <div className={styles.container}>
      <div className={styles.buttons}>
        <button
          type="button"
          className={styles.primary}
          disabled={isPending}
          onClick={() => setSelectedAction("edit")}
        >
          Edit
        </button>

        {!isSelf && (
          <>
            <button
              type="button"
              className={styles.primary}
              disabled={isPending}
              onClick={() => setSelectedAction("role")}
            >
              Change role
            </button>

            <button
              type="button"
              className={
                user.is_active
                  ? styles.danger
                  : styles.successButton
              }
              disabled={isPending}
              onClick={() =>
                setSelectedAction(accountAction)
              }
            >
              {user.is_active ? "Disable" : "Enable"}
            </button>

            <button
              type="button"
              className={styles.warning}
              disabled={isPending}
              onClick={() => setSelectedAction("revoke")}
            >
              Revoke sessions
            </button>
          </>
        )}
      </div>

      {selectedAction && (
        <form
          key={selectedAction}
          action={formAction}
          className={styles.form}
        >
          <input
            type="hidden"
            name="id"
            value={user.id}
          />

          <input
            type="hidden"
            name="action"
            value={selectedAction}
          />

          <p>{messages[selectedAction]}</p>

          {selectedAction === "edit" && (
            <>
              <label className={styles.field}>
                Full name

                <input
                  name="name"
                  defaultValue={user.name}
                  minLength={2}
                  maxLength={100}
                  required
                />
              </label>

              <label className={styles.field}>
                Email address

                <input
                  name="email"
                  type="email"
                  defaultValue={user.email}
                  maxLength={255}
                  required
                />
              </label>
            </>
          )}

          {selectedAction === "role" && (
            <label className={styles.field}>
              Account role

              <select
                name="role"
                defaultValue={user.role}
              >
                <option value="user">User</option>
                <option value="admin">
                  Administrator
                </option>
              </select>
            </label>
          )}

          <ActionButtons
  isPending={isPending}
  onCancel={() => setSelectedAction(null)}
  variant={
    selectedAction === "disable"
      ? "danger"
      : "primary"
  }
/>
        </form>
      )}

      <ActionFeedback
  error={state.error}
  success={state.success}
/>

      {state.success && (
        <p className={styles.success} role="status">
          {state.success}
        </p>
      )}
    </div>
  );
}
