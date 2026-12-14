import css from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={css.footer}>
      <div className={css.wrap}>
        <p>© {year} NoteHub. All rights reserved.</p>
        <p>
          Developed by{' '}
          <a href="https://github.com/goitacademy" target="_blank" rel="noopener noreferrer">
            GoIT Academy
          </a>
        </p>
      </div>
    </footer>
  );
}
