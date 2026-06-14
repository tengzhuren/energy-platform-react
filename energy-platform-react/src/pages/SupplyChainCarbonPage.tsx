import type { ColumnsType } from 'antd/es/table';
import { supplyChainOption } from '../charts/options';
import { ChartPanel } from '../components/ChartPanel';
import { DataTable } from '../components/DataTable';
import { PageHeader } from '../components/PageHeader';
import { PanelCard } from '../components/PanelCard';
import { supplyChainRows } from '../data/domain';

type Row = (typeof supplyChainRows)[number];

export function SupplyChainCarbonPage() {
  const columns: ColumnsType<Row> = [
    { title: '供应商名称', dataIndex: 'name' },
    { title: '碳排放量（吨CO₂）', dataIndex: 'emission' },
    { title: '占比', dataIndex: 'ratio' }
  ];
  return (
    <div className="page">
      <PageHeader title="供应链碳管理" />
      <div className="solid-panel">
        <div className="two-column-grid">
          <ChartPanel title="供应商碳排放" option={supplyChainOption()} className="supply-chain-chart" />
          <PanelCard title="供应商碳排放详情"><DataTable columns={columns} data={supplyChainRows} /></PanelCard>
        </div>
      </div>
    </div>
  );
}
