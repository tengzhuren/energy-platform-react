interface StatusBadgeProps {
  status: string;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const className = status === '启用' || status === '已完成' || status === '已完整' ? 'active' : status === '草稿' || status === '进行中' ? 'draft' : 'default';
  return <span className={`status-badge ${className}`}>{status}</span>;
}
