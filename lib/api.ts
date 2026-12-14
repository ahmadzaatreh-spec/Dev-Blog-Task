import 'server-only';
import { cache } from 'react';
import { createBlogService } from './server/blog-service';

const service = createBlogService(process.env.API_BASE_URL ?? 'http://127.0.0.1:8000', fetch);
export const blogService = { ...service, getPostById: cache(service.getPostById), getAuthors: cache(service.getAuthors), getCategories: cache(service.getCategories) };
export const { getPosts, getPostById, getAuthors, getCategories } = blogService;
