"use client";

import { useRef } from "react";
import type { Author, Category } from "@/lib/types";
import { createPost } from "@/app/posts/create/actions";

type CreatePostDialogProps = {
  authors: Author[];
  categories: Category[];
};

export default function CreatePostDialog({
  authors,
  categories
}: CreatePostDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  function openDialog() {
    dialogRef.current?.showModal();
  }

  function closeDialog() {
    dialogRef.current?.close();
  }

  async function handleSubmit(formData: FormData) {
    await createPost(formData);
    dialogRef.current?.close();
  }

  return (
    <>
      <button
        type="button"
        className="create-post-btn"
        onClick={openDialog}
      >
        + Create Post
      </button>

      <dialog
        ref={dialogRef}
        className="create-post-dialog"
        aria-labelledby="dialog-title"
        onClick={event => {
          if (event.target === event.currentTarget) {
            closeDialog();
          }
        }}
      >
        <div className="dialog-content">

          <header className="dialog-header">
            <div>
              <h2 id="dialog-title">Create a new post</h2>
              <p>Share your knowledge with the developer community.</p>
            </div>

            <button
              type="button"
              className="dialog-close-btn"
              onClick={closeDialog}
              aria-label="Close dialog"
            >
              ×
            </button>
          </header>

          <form
            action={handleSubmit}
            className="create-post-form"
          >
            <div className="form-group">
              <label htmlFor="title">Post title</label>

              <input
                id="title"
                name="title"
                placeholder="Enter your post title"
                minLength={3}
                maxLength={120}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="category">Category</label>

                <select id="category" name="category" required>
                  <option value="">Select category</option>

                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="author">Author</label>

                <select id="author" name="author_id" required>
                  <option value="">Select author</option>

                  {authors.map(author => (
                    <option key={author.id} value={author.id}>
                      {author.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="cover_image">
                Cover image URL <span>(Optional)</span>
              </label>

              <input
                id="cover_image"
                name="cover_image"
                type="url"
                placeholder="https://example.com/image.jpg"
              />
            </div>

            <div className="form-group">
              <label htmlFor="body">Post content</label>

              <textarea
                id="body"
                name="body"
                rows={6}
                placeholder="Start writing your post..."
                required
              />
            </div>

            <div className="form-actions">
              <button
                type="button"
                className="cancel-post-btn"
                onClick={closeDialog}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="publish-post-btn"
              >
                Publish Post
              </button>
            </div>
          </form>
        </div>
      </dialog>
    </>
  );
}