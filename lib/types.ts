import type { Post } from "./mock-data";

export type {
  Post,
  Author,
  Category
} from "./mock-data";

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