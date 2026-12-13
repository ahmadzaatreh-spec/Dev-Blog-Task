import type {
  Post,
  Author,
  Category,
  PostsResponse,
  PostsParams
} from "./types";

const BASE_URL =
  process.env.API_BASE_URL ?? "http://127.0.0.1:8000";

type BackendPost = {
  id: number;
  title: string;
  body: string;
  category: Category;
  author_id: number;
  cover_image: string | null;
  created_at: string;
};

type BackendPostsResponse = {
  items: BackendPost[];
  total: number;
  page: number;
  page_size: number;
};

function mapPost(post: BackendPost): Post {
  return {
    id: post.id,
    title: post.title,
    body: post.body,
    category: post.category,
    authorId: post.author_id,
    coverImage:
    post.cover_image?.startsWith("https://") ||
    post.cover_image?.startsWith("http://")
    ? post.cover_image
    : "/placeholder.svg",
    createdAt: post.created_at
  };
}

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
  params.set("page_size", "6");

  const response = await fetch(
    `${BASE_URL}/posts?${params.toString()}`,
    { cache: "no-store" }
  );

  const data =
    await handleResponse<BackendPostsResponse>(response);

  return {
    posts: data.items.map(mapPost),
    total: data.total,
    page: data.page,
    pageSize: data.page_size,
    totalPages: Math.ceil(data.total / data.page_size)
  };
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

  const data = await handleResponse<BackendPost>(response);

  return mapPost(data);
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