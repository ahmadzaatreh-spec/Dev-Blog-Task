export type Author = {
  id: number;
  name: string;
  role: string;
  total_posts: number;
};

export type Category = string;

export type Post = {
  id: number;
  title: string;
  body: string;
  category: Category;
  coverImage: string;
  authorId: number;
  createdAt: string;
};

export type PostsResponse = {
  posts: Post[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};

export type PostsParams = {
  q?: string;
  category?: string;
  author?: string;
  page?: number;
};

export type PostCreate = {
  title: string;
  body: string;
  category: string;
  author_id: number;
  cover_image: string | null;
};

export type PostUpdate = Partial<PostCreate>;

export type Role = "admin" | "user";

export type User = {
  id: number;
  name: string;
  email: string;
  role: Role;
  is_active: boolean;
  created_at: string;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type SignupRequest = {
  name: string;
  email: string;
  password: string;
};

export type TokenResponse = {
  access_token: string;
  token_type: string;
};

export type MessageResponse = {
  message: string;
};

export type RegistrationStatus =
  | "pending"
  | "confirmed"
  | "rejected"
  | "deleted";

export type RegistrationRequest = {
  id: number;
  name: string;
  email: string;
  status: RegistrationStatus;
  created_at: string;
  reviewed_at: string | null;
  reviewed_by: number | null;
  rejection_reason: string | null;
};

export type UserUpdate = {
  name?: string;
  email?: string;
  is_active?: boolean;
};

export type UserRoleUpdate = {
  role: Role;
};