import { cookies } from 'next/headers';
import { api } from './api';
import type { FetchNotesResponse, Note, NoteTag } from '@/types/note';
import type { User } from '@/types/user';

interface FetchNotesParams {
  page: number;
  perPage: number;
  search?: string;
  tag?: NoteTag;
}

async function getCookiesHeader(cookieHeader?: string): Promise<string> {
  if (cookieHeader !== undefined) {
    return cookieHeader;
  }
  const cookieStore = await cookies();
  return cookieStore.toString();
}

export async function fetchNotes({
  page,
  perPage,
  search,
  tag,
}: FetchNotesParams): Promise<FetchNotesResponse> {
  const { data } = await api.get<FetchNotesResponse>('/notes', {
    params: {
      page,
      perPage,
      ...(search ? { search } : {}),
      ...(tag ? { tag } : {}),
    },
    headers: {
      Cookie: await getCookiesHeader(),
    },
  });
  return data;
}

export async function fetchNoteById(id: string): Promise<Note> {
  const { data } = await api.get<Note>(`/notes/${id}`, {
    headers: {
      Cookie: await getCookiesHeader(),
    },
  });
  return data;
}

export async function getMe(): Promise<User> {
  const { data } = await api.get<User>('/users/me', {
    headers: {
      Cookie: await getCookiesHeader(),
    },
  });
  return data;
}

export async function checkSession(cookieHeader?: string): Promise<boolean> {
  try {
    const { data } = await api.get<{ success: boolean }>('/auth/session', {
      headers: {
        Cookie: await getCookiesHeader(cookieHeader),
      },
    });
    return data.success;
  } catch {
    return false;
  }
}
