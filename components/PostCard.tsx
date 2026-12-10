import Link from "next/link";

import AuthorAvatar from "./AuthorAvatar";

import { formatDate, getPostGradient } from "@/lib/utils";

import type { Post, Author } from "@/lib/types";

type PostCardProps = {
  post: Post;
  author: Author;
};

export default function PostCard({
  post,
  author
}: PostCardProps) {
  return (
    <article className="post-card">
      <Link
        href={`/posts/${post.id}`}
        className="post-card-link"
      >
        <div
          className="post-cover"
          style={{
            background: getPostGradient(post.id)
          }}
          aria-hidden="true"
        />

        <div className="post-content">
          <span className="category-badge">
            {post.category}
          </span>

          <h2 className="post-title">
            {post.title}
          </h2>

          <div className="post-meta">
            <AuthorAvatar author={author} />

            <span>{author.name}</span>

            <span aria-hidden="true">·</span>

            <time dateTime={post.createdAt}>
              {formatDate(post.createdAt)}
            </time>
          </div>
        </div>
      </Link>
    </article>
  );
}