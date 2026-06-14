import { energyFlowOption } from '../charts/options';
import { ChartPanel } from '../components/ChartPanel';
import { PageHeader } from '../components/PageHeader';

export function EnergyFlowPage() {
  return (
    <div className="page">
      <PageHeader title="能流分析" />
      <div className="solid-panel">
        <ChartPanel title="能源流向图" option={energyFlowOption()} large />
      </div>
    </div>
  );
}
