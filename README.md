# DevBlog

A responsive developer blog built with Next.js, React and TypeScript using the App Router.

## Features

- Custom REST API routes
- Server-side data fetching
- Search by post title
- Category and author filtering
- URL-based pagination and filters
- Dynamic post details
- Custom post not found page
- Separate About layout
- Lazy-loaded About details
- Optimized cover images using Next.js Image
- Responsive mobile, tablet and desktop layouts

## Getting Started

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000.

## Production

```bash
npm run build
npm run start
```

## Code Quality

```bash
npm run lint
npx tsc --noEmit
```

## API Endpoints

| Endpoint | Description |
|---|---|
| `/api/posts` | Paginated and filtered posts |
| `/api/posts/[id]` | Individual post |
| `/api/authors` | All authors |
| `/api/categories` | All categories |

## Environment

The API defaults to `http://localhost:3000/api`.

For a different server address, configure `API_BASE_URL` in `.env.local`.

## Technologies

- Next.js
- React
- TypeScript
- CSS
- Picsum Photos
