import type { ColumnsType } from 'antd/es/table';
import { benchmarkOption } from '../charts/options';
import { ChartPanel } from '../components/ChartPanel';
import { DataTable } from '../components/DataTable';
import { PageHeader } from '../components/PageHeader';
import { PanelCard } from '../components/PanelCard';
import { benchmarkRows } from '../data/domain';

type Row = (typeof benchmarkRows)[number];

export function EfficiencyBenchmarkPage() {
  const columns: ColumnsType<Row> = [
    { title: '指标名称', dataIndex: 'name' },
    { title: '当前值', dataIndex: 'current' },
    { title: '行业标杆', dataIndex: 'benchmark' },
    { title: '最佳实践', dataIndex: 'best' },
    { title: '差距', dataIndex: 'gap' }
  ];
  return (
    <div className="page">
      <PageHeader title="能效对标" />
      <div className="solid-panel">
        <div className="two-column-grid">
          <ChartPanel title="能效指标对比" option={benchmarkOption()} />
          <PanelCard title="对标指标详情"><DataTable columns={columns} data={benchmarkRows} /></PanelCard>
        </div>
      </div>
    </div>
  );
}
