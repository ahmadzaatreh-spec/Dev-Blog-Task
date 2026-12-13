import Image from "next/image";
import Link from "next/link";
import AuthorAvatar from "@/components/AuthorAvatar";
import { formatDate } from "@/lib/utils";
import type { Post, Author } from "@/lib/types";

type PostCardProps = {
  post: Post;
  author: Author;
  priority?: boolean;
};

export default function PostCard({
  post,
  author,
  priority = false
}: PostCardProps) {
  return (
    <article className="post-card">
      <Link
        href={`/posts/${post.id}`}
        className="post-card-link"
      >
        <div className="post-cover">
          <Image
            src={post.coverImage || "/placeholder.svg"}
            alt={post.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            loading={priority ? "eager" : "lazy"}
          />
        </div>

        <div className="post-content">
          <span className="category-badge">
            {post.category}
          </span>

          <h2 className="post-title">{post.title}</h2>

          <div className="post-meta">
            <AuthorAvatar author={author} />

            <span>{author.name}</span>

            <time dateTime={post.createdAt}>
              {formatDate(post.createdAt)}
            </time>
          </div>
        </div>
      </Link>
    </article>
  );
}