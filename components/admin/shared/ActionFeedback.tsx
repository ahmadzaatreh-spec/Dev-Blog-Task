
import styles from "./AdminActions.module.css";

type ActionFeedbackProps = {
  error?: string;
  success?: string;
};

export default function ActionFeedback({
  error,
  success
}: ActionFeedbackProps) {
  if (error) {
    return (
      <p className={styles.error} role="alert">
        {error}
      </p>
    );
  }

  if (success) {
    return (
      <p className={styles.success} role="status">
        {success}
      </p>
    );
  }

  return null;
}
