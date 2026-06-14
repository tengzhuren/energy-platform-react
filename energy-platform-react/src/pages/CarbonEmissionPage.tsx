import { carbonStructureOption, carbonTrendOption } from '../charts/options';
import { ChartPanel } from '../components/ChartPanel';
import { MetricCard } from '../components/MetricCard';
import { PageHeader } from '../components/PageHeader';
import { carbonData } from '../data/domain';

export function CarbonEmissionPage() {
  return (
    <div className="page">
      <PageHeader title="碳排放" />
      <div className="solid-panel">
        <div className="carbon-stats">
          <MetricCard item={{ title: '碳排放总量', value: carbonData.total.emission.toFixed(2), unit: '吨CO₂', icon: '🌍', color: 'carbon' }} />
          <MetricCard item={{ title: '净购入电力和热力CO₂排放', value: carbonData.purchasedPowerHeat.total.toFixed(2), unit: '吨CO₂', icon: '⚡', color: 'energy', positive: false }} />
          <MetricCard item={{ title: '化石燃料燃烧', value: carbonData.fossilFuel.total.toFixed(2), unit: '吨CO₂', icon: '🔥', color: 'gas' }} />
        </div>
        <div className="two-column-grid">
          <ChartPanel title="碳排放趋势" option={carbonTrendOption()} />
          <ChartPanel title="碳排放结构" option={carbonStructureOption()} />
        </div>
      </div>
    </div>
  );
}
