import { budgetExecutionOption, carbonBudgetOption } from '../charts/options';
import { ChartPanel } from '../components/ChartPanel';
import { MetricCard } from '../components/MetricCard';
import { PageHeader } from '../components/PageHeader';
import { budgetData } from '../data/domain';

export function BudgetManagementPage() {
  return (
    <div className="page">
      <PageHeader title="用能与碳排放预算管理" />
      <div className="solid-panel">
        <div className="budget-stats">
          <MetricCard item={{ title: '能源预算', value: budgetData.total.monthlyBudget.toFixed(2), unit: '万元/月', icon: '⚡', color: 'energy' }} />
          <MetricCard item={{ title: '实际月均能源费用', value: budgetData.total.monthlyActual.toFixed(2), unit: '万元/月', icon: '💰', color: 'cost' }} />
          <MetricCard item={{ title: '碳排放预算', value: budgetData.carbon.monthlyAverage.toFixed(2), unit: '吨CO₂/月', icon: '🌍', color: 'carbon' }} />
          <MetricCard item={{ title: '实际月均碳排放', value: budgetData.carbon.monthlyActual.toFixed(2), unit: '吨CO₂/月', icon: '📊', color: 'efficiency' }} />
        </div>
        <div className="two-column-grid">
          <ChartPanel title="能源预算执行情况" option={budgetExecutionOption()} />
          <ChartPanel title="碳排放预算执行情况" option={carbonBudgetOption()} />
        </div>
      </div>
    </div>
  );
}
