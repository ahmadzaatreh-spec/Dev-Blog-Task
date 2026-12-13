import PostCard from "./PostCard";

import type { Post, Author } from "@/lib/types";

type PostGridProps = {
  posts: Post[];
  authors: Author[];
};

export default function PostGrid({
  posts,
  authors
}: PostGridProps) {
  if (posts.length === 0) {
    return (
      <p className="empty-posts" role="status">
        No posts found.
      </p>
    );
  }

  return (
    <div className="post-grid">
      {posts.map((post, index) => {
        const author = authors.find(
          author => author.id === post.authorId
        );

        if (!author) return null;

        return (
          <PostCard
            key={post.id}
            post={post}
            author={author}
            priority={index === 0}
          />
        );
      })}
    </div>
  );
}