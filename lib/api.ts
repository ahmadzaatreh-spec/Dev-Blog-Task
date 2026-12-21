import "server-only";

import { cache } from "react";

import { API_BASE_URL } from "./server/config";
import { createBlogService } from "./server/blog-service";
import { createAuthService } from "./server/auth-service";
import { createAdminService } from "./server/admin-service";
import { authenticatedFetch } from "./server/authenticated-fetch";
import { getSession } from "./server/session";

const service = createBlogService(
  API_BASE_URL,
  authenticatedFetch
);

export const blogService = {
  ...service,
  getPostById: cache(service.getPostById),
  getAuthors: cache(service.getAuthors),
  getCategories: cache(service.getCategories),
};

export const authService = createAuthService(
  API_BASE_URL,
  fetch
);

export const adminService = createAdminService(
  API_BASE_URL,
  authenticatedFetch
);

export const getCurrentUser = cache(async () => {
  const token = await getSession();

  if (!token) {
    return null;
  }

  return authService.getCurrentUser(token);
});

export const {
  getPosts,
  getPostById,
  getAuthors,
  getCategories,
} = blogService;