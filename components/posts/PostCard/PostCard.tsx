import postCardStyles from "./PostCard.module.css";
import CoverImage from "@/components/shared/CoverImage/CoverImage";
import Badge from "@/components/shared/Badge/Badge";
import Link from "next/link";
import AuthorAvatar from "@/components/shared/AuthorAvatar/AuthorAvatar";
import { formatDate } from "@/lib/utils";
import type { Post, Author } from "@/lib/types";

type PostCardProps = {
  post: Post;
  author?: Author;
  eager?: boolean;
};

export default function PostCard({ post, author, eager }: PostCardProps) {
  return (
    <article className={postCardStyles["post-card"]}>
      <Link href={`/posts/${post.id}`} className={postCardStyles["post-card-link"]}>
        <div className={postCardStyles["post-cover"]}>
          <CoverImage src={post.coverImage} alt={post.title} eager={eager} />
        </div>

        <div className={postCardStyles["post-content"]}>
          <Badge>{post.category}</Badge>

          <h2 className={postCardStyles["post-title"]}>{post.title}</h2>

          <div className={postCardStyles["post-meta"]}>
            {author ? <><AuthorAvatar author={author} /><span>{author.name}</span></> : <span>Unknown author</span>}

            <time dateTime={post.createdAt}>
              {formatDate(post.createdAt)}
            </time>
          </div>
        </div>
      </Link>
    </article>
  );
}