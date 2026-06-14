import { strategyAnalysisOption } from '../charts/options';
import { ChartPanel } from '../components/ChartPanel';
import { PageHeader } from '../components/PageHeader';
import { PanelCard } from '../components/PanelCard';

const recommendations = [
  ['💡', '提高能源利用效率', '优化用能设备，淘汰老旧设备及高耗能设备，可提高8%能源利用效率'],
  ['🔥', '燃气系统优化', '对燃气管道进行保温改造，可减少热能损耗约8%'],
  ['☀️', '光伏发电扩容', '建议新增光伏装机容量，可进一步提高自发电比例']
];

export function EnergyStrategyPage() {
  return (
    <div className="page">
      <PageHeader title="能源分析与用能策略" />
      <div className="solid-panel">
        <div className="two-column-grid">
          <ChartPanel title="能源消费分析" option={strategyAnalysisOption()} />
          <PanelCard title="用能策略推荐">
            <div className="recommendation-list">
              {recommendations.map(([icon, title, content]) => (
                <div className="recommendation-item" key={title}>
                  <div className="recommendation-title"><span>{icon}</span>{title}</div>
                  <p>{content}</p>
                </div>
              ))}
            </div>
          </PanelCard>
        </div>
      </div>
    </div>
  );
}
