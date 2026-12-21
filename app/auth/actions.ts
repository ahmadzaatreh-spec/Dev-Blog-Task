
"use server";

import { redirect } from "next/navigation";
import { getApiErrorMessage } from "@/lib/server/api-error";

import { authService } from "@/lib/api";
import { AuthApiError } from "@/lib/server/auth-service";
import {
  createSession,
  getSession,
  deleteSession,
} from "@/lib/server/session";


type ActionState = {
  error?: string;
  success?: string;
};





export async function loginAction(
  _previousState: ActionState,
  formData: FormData
): Promise<ActionState> {

  const email = String(
    formData.get("email") ?? ""
  ).trim().toLowerCase();

  const password = String(
    formData.get("password") ?? ""
  );

  if (!email || !password) {
    return {
      error: "Email and password are required.",
    };
  }

  try {
    const response = await authService.login({
      email,
      password,
    });

    await createSession(response.access_token);

  } catch (error) {
    return { error: getApiErrorMessage(error) };
  }

  redirect("/posts");
}


export async function signupAction(
  _previousState: ActionState,
  formData: FormData
): Promise<ActionState> {

  const name = String(
    formData.get("name") ?? ""
  ).trim();

  const email = String(
    formData.get("email") ?? ""
  ).trim().toLowerCase();

  const password = String(
    formData.get("password") ?? ""
  );

  const confirmPassword = String(
    formData.get("confirmPassword") ?? ""
  );

  if (!name || !email || !password) {
    return {
      error: "All fields are required.",
    };
  }

  if (password.length < 8) {
    return {
      error: "Password must contain at least 8 characters.",
    };
  }

  if (password !== confirmPassword) {
    return {
      error: "Passwords do not match.",
    };
  }

  try {
    const response = await authService.signup({
      name,
      email,
      password,
    });

    return {
      success: response.message,
    };

  } catch (error) {
    return { error: getApiErrorMessage(error) };
  }
}


export async function logoutAction(): Promise<void> {

  const token = await getSession();

  try {
    if (token) {
      await authService.logout(token);
    }

  } catch (error) {
    if (
      !(error instanceof AuthApiError) ||
      ![401, 403].includes(error.status)
    ) {
      throw new Error(
        "Could not revoke your session. Please try again."
      );
    }
  }

  await deleteSession();

  redirect("/login");
}
