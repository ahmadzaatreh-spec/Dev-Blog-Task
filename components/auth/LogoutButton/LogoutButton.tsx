"use client";

import { useFormStatus } from "react-dom";
import { logoutAction } from "@/app/auth/actions";

import styles from "./LogoutButton.module.css";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      className={styles.button}
      disabled={pending}
    >
      {pending ? "Signing out..." : "Logout"}
    </button>
  );
}

export default function LogoutButton() {
  return (
    <form action={logoutAction}>
      <SubmitButton />
    </form>
  );
}