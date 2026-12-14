import css from './page.module.css';

export default function Loading() {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <p className={css.description}>Loading...</p>
      </div>
    </main>
  );
}
