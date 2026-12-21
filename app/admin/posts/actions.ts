
"use server";

import { revalidatePath } from "next/cache";

import { blogService } from "@/lib/api";
import { requireAdmin } from "@/lib/server/guards";
import { validatePost } from "@/lib/validation/post";
import { getApiErrorMessage } from "@/lib/server/api-error";

type ActionState = {
  success?: string;
  error?: string;
};

export async function postAction(
  _: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();

  const id = Number(formData.get("id"));
  const action = formData.get("action");

  if (!Number.isSafeInteger(id) || id <= 0) {
    return { error: "Invalid post ID." };
  }

  let message: string;

  try {
    switch (action) {
      case "edit": {
        const result = validatePost(formData);

        if (!result.success) {
          return { error: result.error };
        }

        await blogService.updatePost(
          id,
          result.data
        );

        message = "Post updated successfully.";
        break;
      }

      case "delete":
        await blogService.deletePost(id);
        message = "Post deleted successfully.";
        break;

      default:
        return { error: "Invalid action." };
    }
  } catch (error) {
    return {
      error: getApiErrorMessage(error)
    };
  }

  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/posts");
  revalidatePath("/posts");
  revalidatePath(`/posts/${id}`);
  revalidatePath("/about");

  return { success: message };
}
