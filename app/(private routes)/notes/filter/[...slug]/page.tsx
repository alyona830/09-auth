import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { QueryClient, HydrationBoundary, dehydrate } from '@tanstack/react-query';
import { fetchNotes } from '@/lib/api/serverApi';
import NotesClient from '@/components/NotesClient/NotesClient';
import { NOTE_TAGS, type NoteTag } from '@/types/note';

interface NotesPageProps {
  params: Promise<{ slug: string[] }>;
}

const validTags = ['all', ...NOTE_TAGS] as const;

export async function generateMetadata({ params }: NotesPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tag = slug?.[0] ?? 'all';

  const title = tag === 'all' ? 'All notes | NoteHub' : `${tag} notes | NoteHub`;
  const description =
    tag === 'all'
      ? 'Browse all your notes in NoteHub, search and organize them by tags.'
      : `Browse ${tag} notes in NoteHub, search and organize them by tags.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://notehub.com/notes/filter/${tag}`,
      siteName: 'NoteHub',
      images: [
        {
          url: 'https://ac.goit.global/fullstack/react/notehub-og-meta.jpg',
          width: 1200,
          height: 630,
          alt: 'NoteHub application preview',
        },
      ],
      type: 'website',
    },
  };
}

export default async function NotesPage({ params }: NotesPageProps) {
  const { slug } = await params;
  const tag = slug?.[0] ?? 'all';

  if (!(validTags as readonly string[]).includes(tag)) {
    notFound();
  }

  const queryClient = new QueryClient();

  try {
    await queryClient.prefetchQuery({
      queryKey: ['notes', tag, 1, ''],
      queryFn: () =>
        fetchNotes({
          page: 1,
          perPage: 12,
          search: '',
          tag: tag === 'all' ? undefined : (tag as NoteTag),
        }),
    });
  } catch {
    // The client component will handle the error state and retry the request.
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient tag={tag} />
    </HydrationBoundary>
  );
}
