
"use server";

import { revalidatePath } from "next/cache";

import { adminService } from "@/lib/api";
import { requireAdmin } from "@/lib/server/guards";
import { getApiErrorMessage } from "@/lib/server/api-error";

type ActionState = {
  success?: string;
  error?: string;
};

export async function registrationAction(
  _: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();

  const id = Number(formData.get("id"));
  const action = String(formData.get("action") ?? "");
  const reason = String(
    formData.get("reason") ?? ""
  ).trim();

  if (!Number.isSafeInteger(id) || id <= 0) {
    return { error: "Invalid registration ID." };
  }

  if (reason.length > 255) {
    return {
      error: "Rejection reason is too long."
    };
  }

  let message: string;

  try {
    switch (action) {
      case "confirm":
        await adminService.confirmRegistration(id);
        message = "Registration confirmed.";
        break;

      case "reject":
        await adminService.rejectRegistration(
          id,
          reason
        );
        message = "Registration rejected.";
        break;

      case "delete":
        await adminService.deleteRegistration(id);
        message = "Registration deleted.";
        break;

      default:
        return { error: "Invalid action." };
    }
  } catch (error) {
  return {
    error: getApiErrorMessage(error)
  };
}

  revalidatePath("/admin");
  revalidatePath("/admin/registrations");
  revalidatePath("/admin/users");

  return { success: message };
}
