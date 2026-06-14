import { Progress } from 'antd';
import type { MetricItem } from '../types';

interface MetricCardProps {
  item: MetricItem;
}

export function MetricCard({ item }: MetricCardProps) {
  const changeClass = item.neutral ? 'neutral' : item.positive === false ? 'negative' : 'positive';
  const changeIcon = item.neutral ? '' : item.positive === false ? '↓' : '↑';

  return (
    <div className="stat-card">
      <div className="stat-header">
        {item.icon ? <div className={`stat-icon ${item.color ?? 'default'}`}>{item.icon}</div> : null}
        <div className="stat-title">{item.title}</div>
      </div>
      <div className="stat-value">
        <span className="value-number">{item.value}</span>
        {item.unit ? <span className="value-unit">{item.unit}</span> : null}
      </div>
      {typeof item.progress === 'number' ? (
        <Progress percent={item.progress} showInfo={false} strokeColor={{ from: '#0099ff', to: '#00d4ff' }} trailColor="rgba(0,153,255,0.1)" />
      ) : null}
      {item.change ? (
        <div className={`stat-change ${changeClass}`}>
          {changeIcon ? <span>{changeIcon}</span> : null}
          <span>{item.change}</span>
        </div>
      ) : null}
    </div>
  );
}
