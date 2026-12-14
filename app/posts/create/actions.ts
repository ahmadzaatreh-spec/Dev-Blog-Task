'use server';
import { updateTag, revalidatePath } from 'next/cache';
import { blogService } from '@/lib/api';
import { normalizeCover, POSTS_TAG } from '@/lib/server/blog-service';
export async function createPost(_: { success: boolean; error: string }, formData: FormData) {
  const title = String(formData.get('title') ?? '').trim();
  const body = String(formData.get('body') ?? '').trim();
  const category = String(formData.get('category') ?? '');
  const author_id = Number(formData.get('author_id'));
  const cover = String(formData.get('cover_image') ?? '').trim();
  if (title.length < 3 || title.length > 120 || !body || !category || !Number.isSafeInteger(author_id) || author_id <= 0) return { success: false, error: 'Please complete all required fields.' };
  if (cover && normalizeCover(cover) === '/placeholder.svg') return { success: false, error: 'Use a valid HTTPS picsum.photos image URL or leave it blank.' };
  try { await blogService.createPost({ title, body, category, author_id, cover_image: cover || null }); }
  catch (error) { console.error('Create post failed', error); return { success: false, error: 'Could not publish the post. Please try again.' }; }
  updateTag(POSTS_TAG);
  revalidatePath('/posts');
  revalidatePath('/about');
  return { success: true, error: '' };
}
