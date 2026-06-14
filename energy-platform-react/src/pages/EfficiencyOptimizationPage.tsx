import { balanceOption, optimizationPotentialOption } from '../charts/options';
import { ChartPanel } from '../components/ChartPanel';
import { PageHeader } from '../components/PageHeader';
import { PanelCard } from '../components/PanelCard';

const actions = [
  ['设备节能改造', '更换高效节能设备，预计年节能10%', '投资回收期：3年'],
  ['余热余压回收', '安装余热回收装置，预计年节能8%', '投资回收期：2.5年'],
  ['智能控制系统', '安装能源智能管理系统，预计年节能5%', '投资回收期：2年']
];

export function EfficiencyOptimizationPage() {
  return (
    <div className="page">
      <PageHeader title="能效平衡与优化" />
      <div className="solid-panel">
        <div className="two-column-grid">
          <ChartPanel title="能效平衡分析" option={balanceOption()} />
          <ChartPanel title="优化潜力评估" option={optimizationPotentialOption()} />
        </div>
        <PanelCard title="优化措施">
          <div className="action-list">
            {actions.map(([title, desc, cost]) => (
              <div className="action-item" key={title}>
                <div className="action-title">{title}</div>
                <div>{desc}</div>
                <div className="action-cost">{cost}</div>
              </div>
            ))}
          </div>
        </PanelCard>
      </div>
    </div>
  );
}
