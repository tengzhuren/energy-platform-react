interface PageHeaderProps {
  title: string;
}

export function PageHeader({ title }: PageHeaderProps) {
  return (
    <div className="section-header">
      <h2>{title}</h2>
    </div>
  );
}
