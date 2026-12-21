
"use client";

import styles from "./AdminActions.module.css";

type ActionButtonsProps = {
  isPending: boolean;
  onCancel: () => void;
  submitLabel?: string;
  variant?: "primary" | "danger" | "confirm" | "reject" | "delete";
};

export default function ActionButtons({
  isPending,
  onCancel,
  submitLabel = "Confirm",
  variant = "primary"
}: ActionButtonsProps) {
  return (
    <div className={styles.buttons}>
      <button
        type="submit"
        className={styles[variant]}
        disabled={isPending}
      >
        {isPending ? "Processing..." : submitLabel}
      </button>

      <button
        type="button"
        className={styles.cancel}
        disabled={isPending}
        onClick={onCancel}
      >
        Cancel
      </button>
    </div>
  );
}
