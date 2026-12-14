import Link from 'next/link';
import css from './SidebarNotes.module.css';

const links: { label: string; href: string }[] = [
  { label: 'All notes', href: '/notes/filter/all' },
  { label: 'Todo', href: '/notes/filter/Todo' },
  { label: 'Work', href: '/notes/filter/Work' },
  { label: 'Personal', href: '/notes/filter/Personal' },
  { label: 'Meeting', href: '/notes/filter/Meeting' },
  { label: 'Shopping', href: '/notes/filter/Shopping' },
];

export default function SidebarNotes() {
  return (
    <aside className={css.sidebar}>
      <ul className={css.menuList}>
        {links.map((link) => (
          <li key={link.href} className={css.menuItem}>
            <Link href={link.href} className={css.menuLink}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
