import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import AuthorAvatar from "@/components/AuthorAvatar";

import { getPostById, getAuthors } from "@/lib/api";
import { formatDate, getPostGradient } from "@/lib/utils";

export const dynamic = "force-dynamic";

type PostDetailsPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export async function generateMetadata({
  params
}: PostDetailsPageProps): Promise<Metadata> {
  const { id } = await params;
  const post = await getPostById(id);

  return {
    title: post?.title ?? "Post not found"
  };
}

export default async function PostDetailsPage({
  params
}: PostDetailsPageProps) {
  const { id } = await params;

  const [post, authors] = await Promise.all([
    getPostById(id),
    getAuthors()
  ]);

  if (!post) {
    notFound();
  }

  const author = authors.find(
    author => author.id === post.authorId
  );

  return (
    <section className="post-details-page">
      <Link href="/posts" className="back-link">
        ← Back to posts
      </Link>

      <article className="post-details">
        <div
          className="post-details-cover"
          style={{
            background: getPostGradient(post.id)
          }}
          aria-hidden="true"
        />

        <div className="post-details-content">
          <span className="category-badge">
            {post.category}
          </span>

          <h1>{post.title}</h1>

          <div className="post-details-meta">
            {author && (
              <>
                <AuthorAvatar author={author} />
                <span>by {author.name}</span>
                <span aria-hidden="true">·</span>
              </>
            )}

            <time dateTime={post.createdAt}>
              {formatDate(post.createdAt)}
            </time>
          </div>

          <p className="post-body">
            {post.body}
          </p>
        </div>
      </article>
    </section>
  );
}