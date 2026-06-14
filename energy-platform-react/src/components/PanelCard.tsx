import type { ReactNode } from 'react';

interface PanelCardProps {
  title?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function PanelCard({ title, actions, children, className }: PanelCardProps) {
  return (
    <section className={`panel-card ${className ?? ''}`}>
      {title || actions ? (
        <div className="panel-header">
          {title ? <div className="panel-title">{title}</div> : <div />}
          {actions ? <div className="panel-actions">{actions}</div> : null}
        </div>
      ) : null}
      <div className="panel-content">{children}</div>
    </section>
  );
}
