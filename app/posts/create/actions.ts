"use server";

import { revalidatePath } from "next/cache";

export async function createPost(formData: FormData) {
  const post = {
    title: String(formData.get("title")),
    body: String(formData.get("body")),
    category: String(formData.get("category")),
    author_id: Number(formData.get("author_id")),
    cover_image: String(formData.get("cover_image") ?? "").trim() || null,
  };

  const response = await fetch(
    `${process.env.API_BASE_URL}/posts`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(post)
    }
  );

  if (!response.ok) {
    throw new Error("Failed to create post");
  }

  revalidatePath("/posts");
  return response.json();
}