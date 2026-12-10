import type {
  Post,
  Author,
  Category,
  PostsResponse,
  PostsParams
} from "./types";

const BASE_URL =
  process.env.API_BASE_URL ?? "http://localhost:3000/api";

async function handleResponse<T>(
  response: Response
): Promise<T> {
  if (!response.ok) {
    throw new Error(
      `Request failed with status: ${response.status}`
    );
  }

  return response.json() as Promise<T>;
}

export async function getPosts({
  q = "",
  category = "",
  author = "",
  page = 1
}: PostsParams = {}): Promise<PostsResponse> {
  const params = new URLSearchParams();

  if (q.trim()) {
    params.set("q", q.trim());
  }

  if (category) {
    params.set("category", category);
  }

  if (author) {
    params.set("author", author);
  }

  params.set("page", String(page));

  const response = await fetch(
    `${BASE_URL}/posts?${params.toString()}`,
    { cache: "no-store" }
  );

  return handleResponse<PostsResponse>(response);
}

export async function getPostById(
  id: string | number
): Promise<Post | null> {
  const response = await fetch(
    `${BASE_URL}/posts/${encodeURIComponent(String(id))}`,
    { cache: "no-store" }
  );

  if (response.status === 404) {
    return null;
  }

  return handleResponse<Post>(response);
}

export async function getAuthors(): Promise<Author[]> {
  const response = await fetch(
    `${BASE_URL}/authors`,
    { cache: "no-store" }
  );

  return handleResponse<Author[]>(response);
}

export async function getCategories(): Promise<Category[]> {
  const response = await fetch(
    `${BASE_URL}/categories`,
    { cache: "no-store" }
  );

  return handleResponse<Category[]>(response);
}