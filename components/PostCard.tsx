import Image from "next/image";
import Link from "next/link";
import AuthorAvatar from "@/components/AuthorAvatar";
import { formatDate } from "@/lib/utils";
import type { Post, Author } from "@/lib/types";

type PostCardProps = {
  post: Post;
  author: Author;
};

export default function PostCard({
  post,
  author,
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
            sizes="(max-width: 767px) calc(100vw - 34px), (max-width: 1023px) calc((100vw - 70px) / 2), (max-width: 1039px) calc((100vw - 90px) / 3), 317px"
            className="cover-image"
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