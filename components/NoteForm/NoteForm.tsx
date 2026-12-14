'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useFormStatus } from 'react-dom';
import { useQueryClient } from '@tanstack/react-query';
import { createNote } from '@/lib/api/clientApi';
import { useNoteStore } from '@/lib/store/noteStore';
import { NOTE_TAGS, type NoteTag } from '@/types/note';
import css from './NoteForm.module.css';

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button type="submit" className={css.submitButton} disabled={pending}>
      {pending ? 'Creating...' : 'Create'}
    </button>
  );
}

export default function NoteForm() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { draft, setDraft, clearDraft } = useNoteStore();
  const [error, setError] = useState<string | null>(null);

  async function handleAction(formData: FormData) {
    const title = String(formData.get('title') ?? '').trim();
    const content = String(formData.get('content') ?? '');
    const tag = String(formData.get('tag') ?? 'Todo') as NoteTag;

    if (!title) {
      setError('Title is required');
      return;
    }

    setError(null);

    try {
      await createNote({ title, content, tag });
      clearDraft();
      await queryClient.invalidateQueries({ queryKey: ['notes'] });
      router.push('/notes/filter/all');
    } catch {
      setError('Failed to create note. Please try again.');
    }
  }

  function handleCancel() {
    router.back();
  }

  return (
    <form className={css.form} action={handleAction}>
      <div className={css.formGroup}>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          type="text"
          className={css.input}
          defaultValue={draft.title}
          maxLength={50}
          required
          onChange={(event) => setDraft({ title: event.target.value })}
        />
      </div>

      <div className={css.formGroup}>
        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          name="content"
          rows={8}
          className={css.textarea}
          defaultValue={draft.content}
          maxLength={500}
          onChange={(event) => setDraft({ content: event.target.value })}
        />
      </div>

      <div className={css.formGroup}>
        <label htmlFor="tag">Tag</label>
        <select
          id="tag"
          name="tag"
          className={css.select}
          defaultValue={draft.tag}
          onChange={(event) => setDraft({ tag: event.target.value as NoteTag })}
        >
          {NOTE_TAGS.map((tag) => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
        </select>
      </div>

      {error && <p className={css.error}>{error}</p>}

      <div className={css.actions}>
        <button type="button" className={css.cancelButton} onClick={handleCancel}>
          Cancel
        </button>
        <SubmitButton />
      </div>
    </form>
  );
}
