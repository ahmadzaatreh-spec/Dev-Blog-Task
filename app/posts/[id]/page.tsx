
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import CoverImage from "@/components/shared/CoverImage/CoverImage";
import Badge from "@/components/shared/Badge/Badge";
import AuthorAvatar from "@/components/shared/AuthorAvatar/AuthorAvatar";
import RouteError from "@/components/shared/RouteError/RouteError";

import { getPostById, getAuthors } from "@/lib/api";
import { formatDate } from "@/lib/utils";
import { requireUser } from "@/lib/server/guards";

import styles from "./Details.module.css";

type PostDetailsPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params
}: PostDetailsPageProps): Promise<Metadata> {
  await requireUser();

  const { id } = await params;
  const postId = Number(id);

  if (!Number.isSafeInteger(postId) || postId <= 0) {
    return { title: "Post not found" };
  }

  try {
    const post = await getPostById(postId);

    return {
      title: post ? post.title : "Post not found"
    };
  } catch {
    return {
      title: "Service unavailable"
    };
  }
}

async function loadPostDetails(postId: number) {
  const [post, authors] = await Promise.all([
    getPostById(postId),
    getAuthors()
  ]);

  return { post, authors };
}

export default async function PostDetailsPage({
  params
}: PostDetailsPageProps) {
  await requireUser();

  const { id } = await params;
  const postId = Number(id);

  if (!Number.isSafeInteger(postId) || postId <= 0) {
    notFound();
  }

  let data: Awaited<ReturnType<typeof loadPostDetails>>;

  try {
    data = await loadPostDetails(postId);
  } catch {
    return <RouteError />;
  }

  const { post, authors } = data;

  if (!post) {
    notFound();
  }

  const author = authors.find(
    author => author.id === post.authorId
  );

  return (
    <section className={styles["post-details-page"]}>
      <Link
        href="/posts"
        className={styles["back-link"]}
      >
        ← Back to posts
      </Link>

      <article className={styles["post-details"]}>
        <div className={styles["post-details-cover"]}>
          <CoverImage
            src={post.coverImage}
            alt={post.title}
            detail
            eager
          />
        </div>

        <div className={styles["post-details-content"]}>
          <Badge>{post.category}</Badge>

          <h1>{post.title}</h1>

          <div className={styles["post-details-meta"]}>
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

          <p className={styles["post-body"]}>
            {post.body}
          </p>
        </div>
      </article>
    </section>
  );
}
