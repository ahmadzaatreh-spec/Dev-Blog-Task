import type {
  Author,
  Category,
  Post,
  PostCreate,
  PostsParams,
  PostsResponse
} from '../types';

export interface BlogService {
  getPosts(params?: PostsParams): Promise<PostsResponse>;
  getPostById(id: number): Promise<Post | null>;
  getAuthors(): Promise<Author[]>;
  getCategories(): Promise<Category[]>;
  createPost(post: PostCreate): Promise<void>;
}

type BackendPost = {
  id: number;
  title: string;
  body: string;
  category: Category;
  author_id: number;
  cover_image: string | null;
  created_at: string;
};

type BackendPage = {
  items: BackendPost[];
  total: number;
  page: number;
  page_size: number;
};

type Fetcher = (
  url: string,
  init?: RequestInit & {
    next?: {
      revalidate?: number;
      tags?: string[];
    };
  }
) => Promise<Response>;

export const POSTS_TAG = 'posts';

export function normalizeCover(value: string | null): string {
  try {
    const url = new URL(value ?? '');

    if (
      url.protocol === 'https:' &&
      url.hostname === 'picsum.photos' &&
      !url.port &&
      !url.username &&
      !url.password
    ) {
      return url.href;
    }
  } catch {
    // Missing or invalid URL.
  }

  return '/placeholder.svg';
}

function mapPost(post: BackendPost): Post {
  if (
    !Number.isInteger(post.id) ||
    !Number.isInteger(post.author_id) ||
    typeof post.title !== 'string' ||
    typeof post.body !== 'string' ||
    !Number.isFinite(Date.parse(post.created_at))
  ) {
    throw new Error('Invalid post response');
  }

  return {
    id: post.id,
    title: post.title,
    body: post.body,
    category: post.category,
    authorId: post.author_id,
    coverImage: normalizeCover(post.cover_image),
    createdAt: post.created_at
  };
}

export function createBlogService(
  baseUrl: string,
  fetcher: Fetcher
): BlogService {
  const base = baseUrl.replace(/\/+$/, '');

  const postCache = {
    cache: 'no-store' as const
  };

  const referenceCache = {
    next: {
      revalidate: 300,
      tags: ['blog-reference']
    }
  };

  async function request(
    path: string,
    init?: Parameters<Fetcher>[1]
  ): Promise<Response> {
    return fetcher(`${base}${path}`, {
      ...init,
      signal: AbortSignal.timeout(10000)
    });
  }

  async function json<T>(response: Response): Promise<T> {
    if (!response.ok) {
      throw new Error(
        `Blog API request failed (${response.status})`
      );
    }

    return response.json() as Promise<T>;
  }

  return {
    async getPosts({
      q = '',
      category = '',
      author = '',
      page = 1
    } = {}) {
      const params = new URLSearchParams({
        page: String(page),
        page_size: '6'
      });

      if (q.trim()) {
        params.set('q', q.trim());
      }

      if (category) {
        params.set('category', category);
      }

      if (author) {
        params.set('author', author);
      }

      const response = await request(
        `/posts?${params}`,
        postCache
      );

      const data = await json<BackendPage>(response);

      if (
        !Array.isArray(data.items) ||
        !Number.isInteger(data.total) ||
        !Number.isInteger(data.page) ||
        !Number.isInteger(data.page_size) ||
        data.page_size < 1
      ) {
        throw new Error('Invalid posts response');
      }

      return {
        posts: data.items.map(mapPost),
        total: data.total,
        page: data.page,
        pageSize: data.page_size,
        totalPages: Math.ceil(data.total / data.page_size)
      };
    },

    async getPostById(id) {
      const response = await request(
        `/posts/${id}`,
        postCache
      );

      if (response.status === 404) {
        return null;
      }

      const data = await json<BackendPost>(response);

      return mapPost(data);
    },

    async getAuthors() {
  const response = await request(
    '/authors',
    { cache: 'no-store' }
  );

  const data = await json<Author[]>(response);

  if (
    !Array.isArray(data) ||
    !data.every(author =>
      Number.isInteger(author.total_posts) &&
      author.total_posts >= 0
    )
  ) {
    throw new Error('Invalid authors response');
  }

  return data;
},

    async getCategories() {
      const response = await request(
        '/categories',
        referenceCache
      );

      const data = await json<Category[]>(response);

      if (!Array.isArray(data)) {
        throw new Error('Invalid categories response');
      }

      return data;
    },

    async createPost(post) {
      const response = await request('/posts', {
        method: 'POST',
        cache: 'no-store',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(post)
      });

      await json(response);
    }
  };
}

export async function loadPostsPage(
  service: BlogService,
  params: PostsParams
) {
  const [result, authors, categories] = await Promise.all([
    service.getPosts(params),
    service.getAuthors(),
    service.getCategories()
  ]);

  return {
    result,
    authors,
    categories
  };
}