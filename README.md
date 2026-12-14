# DevBlog — refactored frontend

Based on the uploaded Dec 10 frontend archive and subsequent conversation changes. Keep your existing FastAPI backend and JSON data; this archive does not replace them. Expected API: GET /posts returns {items,total,page,page_size}, GET /posts/{id} returns snake_case PostRead, GET /authors and /categories return arrays, POST /posts accepts PostCreate. Run backend on port 8000.

## Run

Copy .env.example to .env.local (adjust URL if needed), npm ci, npm run dev. Verify with npx tsc --noEmit, npm run lint, npm run build. Dependency installation was blocked by unavailable npm cache in the review environment; these checks have not been run successfully here.

## Architecture

lib/server/blog-service.ts defines BlogService and factory with injected fetch transport and URL. loadPostsPage accepts a BlogService, allowing substitution of a fake. lib/api.ts is the server-only composition root. React cache deduplicates detail/reference requests within a render. Next fetch caches post lists/details for 60 seconds, authors/categories for 300 seconds; free-text search and writes are uncached. Server Action updateTag invalidates post data immediately, and revalidatePath refreshes posts/about. External backend changes may remain cached until revalidation. Cached pages may still display during an outage; uncached failures reach route error boundaries. No automatic retry for writes.

Components are grouped by layout, posts, about and shared. Native dialog uses pending and error state. Cover images use the existing picsum.photos allowlist; unsupported or missing existing images fall back to a local SVG. New submissions reject unsupported hosts. To support other hosts, configure an explicit allowlist in both service and next.config.ts.

## Manual verification

Start both servers. Check listing, search, filters, pagination, details, about totals, dialog cancel/Escape, successful publish with/without cover, invalid cover, backend unavailable on uncached search, retry after restart, unknown post 404, mobile layout. Verify saved JSON and reload. Existing backend JSON storage is not a production database; authentication and concurrent-write safety remain separate work.

### Styling architecture

Component and route styles are scoped with colocated CSS Modules. `app/globals.css` contains only design tokens, resets, global accessibility rules and modal scroll locking. Loading states reuse the post layout and card modules. Shared avatar size overrides use an explicit data attribute. No additional styling dependency is required.

Each component has its own directory with its TSX and CSS module where applicable. Shared feedback styles remain in RouteError/Feedback.module.css and are reused by loading routes.
