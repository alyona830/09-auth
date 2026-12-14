import type { Metadata } from 'next';
import Link from 'next/link';
import css from './Home.module.css';

export const metadata: Metadata = {
  title: '404 - Page not found | NoteHub',
  description: 'The page you are looking for does not exist or has been moved.',
  openGraph: {
    title: '404 - Page not found | NoteHub',
    description: 'The page you are looking for does not exist or has been moved.',
    url: 'https://notehub.com/404',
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

export default function NotFound() {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>404 - Page not found</h1>
        <p className={css.description}>
          Sorry, the page you are looking for does not exist. It may have been moved or deleted.
        </p>
        <p className={css.description}>
          <Link href="/">Go back to the home page</Link>
        </p>
      </div>
    </main>
  );
}
