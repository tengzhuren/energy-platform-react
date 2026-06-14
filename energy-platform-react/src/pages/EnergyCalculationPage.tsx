import { consumptionStructureOption, intensityTrendOption } from '../charts/options';
import { ChartPanel } from '../components/ChartPanel';
import { MetricCard } from '../components/MetricCard';
import { PageHeader } from '../components/PageHeader';

export function EnergyCalculationPage() {
  return (
    <div className="page">
      <PageHeader title="能源消费与强度计算" />
      <div className="solid-panel">
        <div className="calculation-stats">
          <MetricCard item={{ title: '能源消费总量', value: 16531.21, unit: '吨标准煤', icon: '⚡', color: 'energy' }} />
          <MetricCard item={{ title: '单位产值能耗', value: 302.2, unit: '千克标准煤/万元', icon: '📊', color: 'efficiency' }} />
          <MetricCard item={{ title: '单位产品能耗', value: 198.7, unit: '千克标准煤/吨', icon: '🏭', color: 'carbon' }} />
        </div>
        <div className="two-column-grid">
          <ChartPanel title="能源消费结构" option={consumptionStructureOption()} />
          <ChartPanel title="能耗强度趋势" option={intensityTrendOption()} />
        </div>
      </div>
    </div>
  );
}
