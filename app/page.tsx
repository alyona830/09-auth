import css from './Home.module.css';

export default function Home() {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>Welcome to NoteHub</h1>
        <p className={css.description}>
          NoteHub is a simple and convenient application for managing personal notes. In this
          application you can create new notes, view details, delete them, and organize notes by
          popular tags such as Todo, Work, Personal, Meeting and Shopping.
        </p>
        <p className={css.description}>
          Use the search to quickly find the right note, navigate between pages with pagination, and
          filter notes by tag in the sidebar. Create a new note and your unfinished draft will be
          saved automatically, so you will not lose your progress.
        </p>
      </div>
    </main>
  );
}
