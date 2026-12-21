
"use client";

import { useActionState, useState } from "react";

import { registrationAction } from "@/app/admin/registrations/actions";
import type { RegistrationStatus } from "@/lib/types";
import ActionButtons from "../shared/ActionButtons";
import ActionFeedback from "../shared/ActionFeedback";

import styles from "../shared/AdminActions.module.css";

type RegistrationActionsProps = {
  id: number;
  status: RegistrationStatus;
};

type Action = "confirm" | "reject" | "delete";

export default function RegistrationActions({
  id,
  status
}: RegistrationActionsProps) {
  const [selectedAction, setSelectedAction] =
    useState<Action | null>(null);

  const [state, formAction, isPending] =
    useActionState(registrationAction, {});

  if (status === "deleted") {
    return <span>No actions available</span>;
  }

  return (
    <div className={styles.container}>
      <div className={styles.buttons}>
        {status === "pending" && (
          <>
            <button
              type="button"
              className={styles.confirm}
              disabled={isPending}
              onClick={() => setSelectedAction("confirm")}
            >
              Confirm
            </button>

            <button
              type="button"
              className={styles.reject}
              disabled={isPending}
              onClick={() => setSelectedAction("reject")}
            >
              Reject
            </button>
          </>
        )}

        <button
          type="button"
          className={styles.delete}
          disabled={isPending}
          onClick={() => setSelectedAction("delete")}
        >
          Delete
        </button>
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
            value={id}
          />

          <input
            type="hidden"
            name="action"
            value={selectedAction}
          />

          <p>
            Are you sure you want to {selectedAction}
            {" "}this registration?
          </p>

          {selectedAction === "reject" && (
            <label className={styles.field}>
              Rejection reason (optional)

              <textarea
                name="reason"
                maxLength={255}
                placeholder="Enter rejection reason"
                rows={3}
                disabled={isPending}
              />
            </label>
          )}

          {selectedAction === "delete" && (
            <p className={styles.notice}>
              This hides the registration request.
              Existing user accounts are not deleted.
            </p>
          )}

         <ActionButtons
  isPending={isPending}
  onCancel={() => setSelectedAction(null)}
  submitLabel="Continue"
  variant={selectedAction}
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
