# DevBlog — Frontend

A full-stack blogging platform frontend built with Next.js and TypeScript, integrated with a FastAPI backend.

## Technologies

- Next.js
- React
- TypeScript
- CSS Modules
- Server Components
- Server Actions
- FastAPI REST API

## Features

- User login and registration.
- Administrator approval for new registrations.
- Role-based navigation and page protection.
- Blog post browsing, searching, filtering, and pagination.
- Individual post details.
- User profiles.
- Administrator dashboard.
- Post creation, editing, and deletion.
- User and registration management.
- Responsive layouts.
- Reusable UI components.
- Centralized API error handling.
- Loading, error, and not-found pages.

## Project Structure

```text
app/
├── about/
├── admin/
│   ├── posts/
│   ├── registrations/
│   └── users/
├── auth/
├── login/
├── posts/
│   ├── [id]/
│   └── create/
├── profile/
└── signup/

components/
├── about/
├── admin/
├── auth/
├── layout/
├── posts/
└── shared/

lib/
├── server/
├── validation/
├── api.ts
├── session-config.ts
├── types.ts
└── utils.ts

public/
proxy.ts
next.config.ts
```

## Architecture

The application uses the Next.js App Router with a server-first architecture.

- **App:** Application routes, layouts, and server actions.
- **Components:** Reusable user interface components.
- **Services:** Server-side communication with the backend.
- **Guards:** Authentication and authorization checks.
- **Validation:** Input validation utilities.
- **Proxy:** Preliminary session-cookie checks for protected routes.

The FastAPI backend is responsible for database operations, authentication, authorization, and rate limiting.

## Getting Started

### Prerequisites

- Node.js
- npm
- Running DevBlog FastAPI backend

### Install Dependencies

```bash
npm ci
```

### Environment Configuration

```bash
cp .env.example .env
```

Configure the backend URL:

```dotenv
API_BASE_URL=http://127.0.0.1:8000
```

### Start Development Server

```bash
npm run dev
```

Open http://localhost:3000.

## Application Routes

| Route | Access |
|---|---|
| / | Public |
| /about | Public |
| /login | Public |
| /signup | Public |
| /posts | Authenticated |
| /posts/[id] | Authenticated |
| /profile | Authenticated |
| /admin | Admin |
| /admin/posts | Admin |
| /admin/users | Admin |
| /admin/registrations | Admin |

## Authentication and Authorization

The frontend communicates with the FastAPI authentication endpoints through server-side services.

- JWT access tokens are stored in HttpOnly cookies.
- Authentication tokens are not stored in localStorage.
- Authenticated API requests are handled server-side.
- Protected pages use server-side authentication guards.
- Administrator pages and mutation actions require administrator permissions.
- Logout revokes the backend session and removes the frontend session cookie.
- The backend remains the authoritative source for permissions.

## Security

- HttpOnly session cookies.
- Secure cookies in production.
- SameSite cookie protection.
- Server-side API configuration.
- Restricted authenticated API destinations.
- Centralized API error handling.
- Security response headers.
- Environment files excluded from Git.
- Backend-managed endpoint rate limiting.

## Available Commands

Start development server:

```bash
npm run dev
```

Check TypeScript:

```bash
npx tsc --noEmit
```

Run ESLint:

```bash
npm run lint
```

Create production build:

```bash
npm run build
```

Start production server:

```bash
npm run start
```

Check dependency vulnerabilities:

```bash
npm audit
```

## Production Deployment

Production deployment requires a reachable backend, HTTPS, secure environment configuration, and appropriate security policies.

Authenticated data is retrieved without persistent shared caching to avoid serving private data across user sessions.