import styles from "./Admin.module.css";

export default function Loading() {
  return (
    <section className={styles.container}>
      <p role="status">Loading admin dashboard...</p>
    </section>
  );
}