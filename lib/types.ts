export type Author = { id: number; name: string; role: string; total_posts: number };
export type Category = "CSS" | "React" | "Testing" | "TypeScript" | "Performance" | "Career";
export type Post = { id: number; title: string; body: string; category: Category; coverImage: string; authorId: number; createdAt: string };
export type PostsResponse = { posts: Post[]; total: number; page: number; pageSize: number; totalPages: number };
export type PostsParams = { q?: string; category?: string; author?: string; page?: number };
export type PostCreate = { title: string; body: string; category: string; author_id: number; cover_image: string | null };
