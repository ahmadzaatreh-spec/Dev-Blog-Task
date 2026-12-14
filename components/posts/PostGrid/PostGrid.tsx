import postGridStyles from "./PostGrid.module.css";
import EmptyState from "@/components/shared/EmptyState/EmptyState";
import PostCard from "../PostCard/PostCard";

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
      <EmptyState message="No posts found." />
    );
  }

  return (
    <div className={postGridStyles["post-grid"]}>
      {posts.map((post, index) => {
        const author = authors.find(
          author => author.id === post.authorId
        );



        return (
          <PostCard
            key={post.id}
            post={post}
            author={author}
            eager={index < 3}
          />
        );
      })}
    </div>
  );
}