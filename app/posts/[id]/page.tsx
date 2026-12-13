import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AuthorAvatar from "@/components/AuthorAvatar";
import { getPostById, getAuthors } from "@/lib/api";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

type PostDetailsPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: PostDetailsPageProps): Promise<Metadata> {
  const { id } = await params;
  const postId = Number(id);

  if (!Number.isSafeInteger(postId) || postId <= 0) {
    return { title: "Post not found" };
  }

  const post = await getPostById(postId);

  return {
    title: post ? post.title : "Post not found",
  };
}

export default async function PostDetailsPage({
  params,
}: PostDetailsPageProps) {
  const { id } = await params;
  const postId = Number(id);

  if (!Number.isSafeInteger(postId) || postId <= 0) {
    notFound();
  }

  const [post, authors] = await Promise.all([
    getPostById(postId),
    getAuthors(),
  ]);

  if (!post) {
    notFound();
  }

  const author = authors.find(
    (author) => author.id === post.authorId
  );

  return (
    <section className="post-details-page">
      <Link href="/posts" className="back-link">
        ← Back to posts
      </Link>

      <article className="post-details">
        <div className="post-details-cover">
          <Image
            src={post.coverImage || "/placeholder.svg"}
            alt={post.title}
            fill
            sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 819px) calc(100vw - 48px), 772px"
            loading="eager"
            className="cover-image"
          />
        </div>

        <div className="post-details-content">
          <span className="category-badge">
            {post.category}
          </span>

          <h1>{post.title}</h1>

          <div className="post-details-meta">
            {author && (
              <>
                <AuthorAvatar author={author} />
                <span>{author.name}</span>
              </>
            )}

            <time dateTime={post.createdAt}>
              {formatDate(post.createdAt)}
            </time>
          </div>

          <p className="post-body">{post.body}</p>
        </div>
      </article>
    </section>
  );
}