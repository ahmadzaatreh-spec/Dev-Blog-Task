
import "server-only";

import type { PostCreate } from "@/lib/types";
import { normalizeCover } from "@/lib/server/blog-service";

type ValidationResult =
  | { success: true; data: PostCreate }
  | { success: false; error: string };

export function validatePost(
  formData: FormData
): ValidationResult {
  const title = String(
    formData.get("title") ?? ""
  ).trim();

  const body = String(
    formData.get("body") ?? ""
  ).trim();

  const category = String(
    formData.get("category") ?? ""
  ).trim();

  const author_id = Number(
    formData.get("author_id")
  );

  const cover = String(
    formData.get("cover_image") ?? ""
  ).trim();

  if (title.length < 3 || title.length > 120) {
    return {
      success: false,
      error: "Title must contain between 3 and 120 characters."
    };
  }

  if (!body) {
    return {
      success: false,
      error: "Post body is required."
    };
  }

  if (!category || category.length > 100) {
    return {
      success: false,
      error: "Select a valid category."
    };
  }

  if (
    !Number.isSafeInteger(author_id) ||
    author_id <= 0
  ) {
    return {
      success: false,
      error: "Select a valid author."
    };
  }

  if (
    cover.length > 2048 ||
    (cover && normalizeCover(cover) === "/placeholder.svg")
  ) {
    return {
      success: false,
      error: "Use a valid HTTPS picsum.photos image URL or leave it blank."
    };
  }

  return {
    success: true,
    data: {
      title,
      body,
      category,
      author_id,
      cover_image: cover || null
    }
  };
}
