import type { ReactNode } from 'react';
import type { PageKey } from '../types';
import { Sidebar } from './Sidebar';
import { TopHeader } from './TopHeader';

interface AppShellProps {
  activeKey: PageKey;
  onChange: (key: PageKey) => void;
  children: ReactNode;
}

export function AppShell({ activeKey, onChange, children }: AppShellProps) {
  return (
    <div className="app-shell">
      <TopHeader />
      <main className="main-content">
        <Sidebar activeKey={activeKey} onChange={onChange} />
        <section className="content-area">{children}</section>
      </main>
    </div>
  );
}
