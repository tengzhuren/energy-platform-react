import type { ColumnsType } from 'antd/es/table';
import { footprintOption } from '../charts/options';
import { ChartPanel } from '../components/ChartPanel';
import { DataTable } from '../components/DataTable';
import { PageHeader } from '../components/PageHeader';
import { PanelCard } from '../components/PanelCard';
import { footprintRows } from '../data/domain';

type Row = (typeof footprintRows)[number];

export function CarbonFootprintPage() {
  const columns: ColumnsType<Row> = [
    { title: '产品名称', dataIndex: 'product' },
    { title: '产品生命周期阶段', dataIndex: 'stage' },
    { title: '碳足迹（kgCO₂/t）', dataIndex: 'footprint' }
  ];
  return (
    <div className="page">
      <PageHeader title="碳足迹核算" />
      <div className="solid-panel">
        <div className="two-column-grid">
          <ChartPanel title="产品碳足迹" option={footprintOption()} />
          <PanelCard title="碳足迹详情"><DataTable columns={columns} data={footprintRows} /></PanelCard>
        </div>
      </div>
    </div>
  );
}
