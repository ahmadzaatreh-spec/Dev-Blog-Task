'use client';
import buttonStyles from "@/components/shared/Button/Button.module.css";
import createPostDialogStyles from "./CreatePostDialog.module.css";
import { useActionState, useRef, useState } from 'react';
import { createPost } from '@/app/posts/create/actions';
import type { Author, Category } from '@/lib/types';
import Button from '@/components/shared/Button/Button';
export default function CreatePostDialog({ authors, categories }: { authors: Author[]; categories: Category[] }) {
  const [values, setValues] = useState({ title: "", body: "", category: "", author_id: "", cover_image: "" });
  function field(name: keyof typeof values) { return { value: values[name], onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setValues(old => ({ ...old, [name]: event.target.value })) }; }
  const dialog = useRef<HTMLDialogElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const [state, submit, pending] = useActionState(async (previous: { success: boolean; error: string }, data: FormData) => {
    const result = await createPost(previous, data);
    if (result.success) { setValues({ title: "", body: "", category: "", author_id: "", cover_image: "" }); dialog.current?.close(); }
    return result;
  }, { success: false, error: '' });
  return <><Button data-primary className={buttonStyles["create-post-btn"]} onClick={() => dialog.current?.showModal()}>+ Create Post</Button>
    <dialog data-create-dialog ref={dialog} className={createPostDialogStyles["create-post-dialog"]} aria-labelledby="create-title" onCancel={e => { if (pending) e.preventDefault(); }} onClick={e => { if (!pending && e.target === e.currentTarget) dialog.current?.close(); }}>
      <div className={createPostDialogStyles["dialog-content"]}><header className={createPostDialogStyles["dialog-header"]}><h2 id="create-title">Create a new post</h2><Button disabled={pending} aria-label="Close dialog" onClick={() => dialog.current?.close()}>×</Button></header>
      <form ref={form} action={submit} className={createPostDialogStyles["create-post-form"]}><fieldset disabled={pending}>
        <label htmlFor="title">Post title</label><input id="title" name="title" {...field("title")} required minLength={3} maxLength={120} />
        <div className={createPostDialogStyles["form-row"]}><div><label htmlFor="category">Category</label><select id="category" name="category" {...field("category")} required><option value="">Select category</option>{categories.map(c => <option key={c}>{c}</option>)}</select></div><div><label htmlFor="author">Author</label><select id="author" name="author_id" {...field("author_id")} required><option value="">Select author</option>{authors.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}</select></div></div>
        <label htmlFor="cover_image">Cover image URL (optional, picsum.photos)</label><input id="cover_image" name="cover_image" {...field("cover_image")} type="url" />
        <label htmlFor="body">Post content</label><textarea id="body" name="body" {...field("body")} required rows={6} />
        {state.error && <p role="alert">{state.error}</p>}
        <div className={createPostDialogStyles["form-actions"]}><Button onClick={() => dialog.current?.close()}>Cancel</Button><Button data-primary type="submit" className={buttonStyles["create-post-btn"]}>{pending ? 'Publishing…' : 'Publish Post'}</Button></div>
      </fieldset></form></div>
    </dialog></>;
}
