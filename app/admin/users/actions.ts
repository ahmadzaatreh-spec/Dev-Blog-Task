
"use server";

import { revalidatePath } from "next/cache";

import { adminService } from "@/lib/api";
import { requireAdmin } from "@/lib/server/guards";
import { getApiErrorMessage } from "@/lib/server/api-error";

type ActionState = {
  success?: string;
  error?: string;
};

export async function userAction(
  _: ActionState,
  formData: FormData
): Promise<ActionState> {
  const admin = await requireAdmin();

  const id = Number(formData.get("id"));
  const action = String(formData.get("action") ?? "");

  if (!Number.isSafeInteger(id) || id <= 0) {
    return { error: "Invalid user ID." };
  }

  let message: string;

  try {
    switch (action) {
      case "edit": {
        const name = String(
          formData.get("name") ?? ""
        ).trim();

        const email = String(
          formData.get("email") ?? ""
        ).trim().toLowerCase();

        if (
          name.length < 2 ||
          name.length > 100 ||
          !email ||
          email.length > 255
        ) {
          return {
            error: "Enter a valid name and email."
          };
        }

        await adminService.updateUser(id, {
          name,
          email
        });

        message = "User information updated.";
        break;
      }

      case "role": {
        const role = formData.get("role");

        if (role !== "admin" && role !== "user") {
          return { error: "Invalid role." };
        }

        if (id === admin.id && role !== "admin") {
          return {
            error: "You cannot demote your own account."
          };
        }

        await adminService.updateUserRole(id, {
          role
        });

        message = "User role updated.";
        break;
      }

      case "enable": {
        await adminService.updateUser(id, {
          is_active: true
        });

        message = "Account enabled.";
        break;
      }

      case "disable": {
        if (id === admin.id) {
          return {
            error: "You cannot disable your own account."
          };
        }

        await adminService.updateUser(id, {
          is_active: false
        });

        message = "Account disabled.";
        break;
      }

      case "revoke": {
        if (id === admin.id) {
          return {
            error: "Use Logout to end your current session."
          };
        }

        await adminService.revokeUserSessions(id);

        message = "All user sessions revoked.";
        break;
      }

      default:
        return { error: "Invalid action." };
    }
  } catch (error) {
  return {
    error: getApiErrorMessage(error)
  };
}

  revalidatePath("/admin");
  revalidatePath("/admin/users");
  revalidatePath("/profile");

  return { success: message };
}
