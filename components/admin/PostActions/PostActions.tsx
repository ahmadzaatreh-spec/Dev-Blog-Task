
"use client";

import { useActionState, useState } from "react";

import { postAction } from "@/app/admin/posts/actions";
import type { Post, Author } from "@/lib/types";

import styles from "../shared/AdminActions.module.css";
import ActionButtons from "../shared/ActionButtons";
import ActionFeedback from "../shared/ActionFeedback";

type PostActionsProps = {
  post: Post;
  authors: Author[];
  categories: string[];
};

export default function PostActions({
  post,
  authors,
  categories
}: PostActionsProps) {
  const [selectedAction, setSelectedAction] =
    useState<"edit" | "delete" | null>(null);

  const [state, formAction, isPending] =
    useActionState(postAction, {});

  return (
    <div className={styles.container}>
      <div className={styles.buttons}>
        <button
          type="button"
          className={styles.primary}
          disabled={isPending}
          onClick={() => setSelectedAction("edit")}
        >
          Edit
        </button>

        <button
          type="button"
          className={styles.danger}
          disabled={isPending}
          onClick={() => setSelectedAction("delete")}
        >
          Delete
        </button>
      </div>

      {selectedAction && (
        <form
          key={selectedAction}
          action={formAction}
          className={styles.form}
        >
          <input
            type="hidden"
            name="id"
            value={post.id}
          />

          <input
            type="hidden"
            name="action"
            value={selectedAction}
          />

          {selectedAction === "edit" ? (
            <>
              <h3>Edit post</h3>

              <label className={styles.field}>
                Title

                <input
                  name="title"
                  defaultValue={post.title}
                  minLength={3}
                  maxLength={120}
                  required
                />
              </label>

              <label className={styles.field}>
                Body

                <textarea
                  name="body"
                  defaultValue={post.body}
                  rows={8}
                  required
                />
              </label>

              <label className={styles.field}>
                Category

                <select
                  name="category"
                  defaultValue={post.category}
                  required
                >
                  {categories.map(category => (
                    <option
                      key={category}
                      value={category}
                    >
                      {category}
                    </option>
                  ))}
                </select>
              </label>

              <label className={styles.field}>
                Author

                <select
                  name="author_id"
                  defaultValue={post.authorId}
                  required
                >
                  {authors.map(author => (
                    <option
                      key={author.id}
                      value={author.id}
                    >
                      {author.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className={styles.field}>
                Cover image URL (optional)

                <input
                  type="url"
                  name="cover_image"
                  maxLength={2048}
                  defaultValue={
                    post.coverImage === "/placeholder.svg"
                      ? ""
                      : post.coverImage
                  }
                  placeholder="https://picsum.photos/..."
                />
              </label>
            </>
          ) : (
            <>
              <h3>Delete post</h3>

              <p>
                Are you sure you want to delete
                &quot;{post.title}&quot;?
              </p>

              <p className={styles.warning}>
                This action is permanent and cannot be undone.
              </p>
            </>
          )}

          <ActionButtons
  isPending={isPending}
  onCancel={() => setSelectedAction(null)}
  submitLabel={
    selectedAction === "edit"
      ? "Save changes"
      : "Confirm deletion"
  }
  variant={
    selectedAction === "delete"
      ? "danger"
      : "primary"
  }
/>
        </form>
      )}

      <ActionFeedback
  error={state.error}
  success={state.success}
/>

      {state.success && (
        <p className={styles.success} role="status">
          {state.success}
        </p>
      )}
    </div>
  );
}
