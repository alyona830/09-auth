import type { ReactNode } from 'react';
import SidebarNotes from '@/components/SidebarNotes/SidebarNotes';
import css from './LayoutNotes.module.css';

interface NotesLayoutProps {
  children: ReactNode;
  modal: ReactNode;
}

export default function NotesLayout({ children, modal }: NotesLayoutProps) {
  return (
    <div className={css.container}>
      <SidebarNotes />
      <div className={css.notesWrapper}>
        {children}
        {modal}
      </div>
    </div>
  );
}
