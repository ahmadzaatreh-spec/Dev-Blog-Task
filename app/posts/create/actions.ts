
"use server";

import { revalidatePath } from "next/cache";

import { blogService } from "@/lib/api";
import { requireAdmin } from "@/lib/server/guards";
import { validatePost } from "@/lib/validation/post";
import { getApiErrorMessage } from "@/lib/server/api-error";

export async function createPost(
  _: { success: boolean; error: string },
  formData: FormData
) {
  await requireAdmin();

  const result = validatePost(formData);

  if (!result.success) {
    return {
      success: false,
      error: result.error
    };
  }

  try {
    await blogService.createPost(result.data);
  } catch (error) {
    return {
      success: false,
      error: getApiErrorMessage(
        error,
        "Could not publish the post."
      )
    };
  }

  revalidatePath("/");
  revalidatePath("/posts");
  revalidatePath("/about");
  revalidatePath("/admin");
  revalidatePath("/admin/posts");

  return {
    success: true,
    error: ""
  };
}
