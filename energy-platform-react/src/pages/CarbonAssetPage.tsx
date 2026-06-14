import { MetricCard } from '../components/MetricCard';
import { PageHeader } from '../components/PageHeader';
import { carbonAssetData } from '../data/domain';

export function CarbonAssetPage() {
  const metrics = [
    { title: '碳配额总量', value: carbonAssetData.allowance.total.toFixed(2), unit: '吨CO₂', icon: '📊' },
    { title: '碳资产价值', value: carbonAssetData.trading.value.toFixed(2), unit: '万元', icon: '💰', color: 'cost' as const },
    { title: '森林碳汇量', value: '-', unit: '', icon: '🌱', color: 'carbon' as const },
    { title: '碳捕获量', value: '-', unit: '', icon: '🔋', color: 'energy' as const },
    { title: '可再生能源占比', value: carbonAssetData.renewableShare.toFixed(2), unit: '%', icon: '⚡', color: 'solar' as const },
    { title: '能源效率提升', value: carbonAssetData.reduction.achieved.toFixed(2), unit: '%', icon: '🏭', color: 'efficiency' as const }
  ];
  return (
    <div className="page">
      <PageHeader title="碳资产管理" />
      <div className="solid-panel">
        <div className="carbon-asset-stats">{metrics.map((item) => <MetricCard key={item.title} item={item} />)}</div>
      </div>
    </div>
  );
}
