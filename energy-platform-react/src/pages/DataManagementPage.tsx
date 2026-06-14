import { Button, Input, Select } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { ReactNode } from 'react';
import { DataTable } from '../components/DataTable';
import { MetricCard } from '../components/MetricCard';
import { PageHeader } from '../components/PageHeader';
import { PageTabs } from '../components/PageTabs';
import { PanelCard } from '../components/PanelCard';
import { StatusBadge } from '../components/StatusBadge';
import { quotaRows } from '../data/domain';

type QuotaRow = (typeof quotaRows)[number];

export function DataManagementPage() {
  const columns: ColumnsType<QuotaRow> = [
    { title: '定额名称', dataIndex: 'name' },
    { title: '适用对象', dataIndex: 'target' },
    { title: '能源类型', dataIndex: 'energyType' },
    { title: '定额值', dataIndex: 'value' },
    { title: '单位', dataIndex: 'unit' },
    { title: '状态', dataIndex: 'status', render: (status) => <StatusBadge status={status} /> },
    { title: '操作', render: () => <Button size="small">编辑</Button> }
  ];

  return (
    <div className="page">
      <PageHeader title="基础数据管理" />
      <div className="solid-panel">
        <PageTabs
          items={[
            { key: 'data-access', label: '数据接入', children: <DataAccess /> },
            { key: 'basic-info', label: '基础信息配置', children: <BasicInfo /> },
            {
              key: 'energy-quota',
              label: '能耗定额管理',
              children: (
                <div className="quota-management">
                  <div className="quota-stats">
                    <MetricCard item={{ title: '定额总数', value: 24, unit: '项', icon: '📊' }} />
                    <MetricCard item={{ title: '已完成', value: 18, unit: '项', icon: '✅' }} />
                    <MetricCard item={{ title: '待完成', value: 6, unit: '项', icon: '⏳' }} />
                  </div>
                  <PanelCard title="能耗定额列表" actions={<Button type="primary">添加定额</Button>}>
                    <DataTable columns={columns} data={quotaRows} />
                  </PanelCard>
                </div>
              )
            }
          ]}
        />
      </div>
    </div>
  );
}

function DataAccess() {
  return (
    <div className="data-access-panel">
      <div className="data-sources">
        <SourceCard icon="⚡" name="智能电表" device="12台" frequency="5分钟" />
        <SourceCard icon="🔥" name="燃气表" device="8台" frequency="10分钟" />
        <SourceCard icon="☀️" name="光伏逆变器" device="5台" frequency="3分钟" />
      </div>
      <section className="import-section">
        <h3>历史数据导入</h3>
        <div className="import-options">
          <ImportOption icon="📄" title="Excel/CSV导入" desc="支持能耗数据批量导入" button="选择文件" />
          <ImportOption icon="🔗" title="API接口" desc="对接外部数据源" button="配置接口" />
        </div>
      </section>
    </div>
  );
}

function SourceCard({ icon, name, device, frequency }: { icon: string; name: string; device: string; frequency: string }) {
  return (
    <div className="source-item">
      <div className="source-icon">{icon}</div>
      <div>
        <div className="source-name">{name}</div>
        <div className="source-status"><span className="status-dot" />正常运行</div>
        <div className="source-details">设备数: {device}　更新频率: {frequency}</div>
      </div>
    </div>
  );
}

function ImportOption({ icon, title, desc, button }: { icon: string; title: string; desc: string; button: string }) {
  return (
    <div className="import-option">
      <div className="option-icon">{icon}</div>
      <div className="option-text">{title}</div>
      <div className="option-desc">{desc}</div>
      <Button type="primary">{button}</Button>
    </div>
  );
}

function BasicInfo() {
  return (
    <div className="info-sections">
      <section className="info-section">
        <h3>厂区信息</h3>
        <div className="info-items">
          <InfoItem label="车间划分"><Select defaultValue="聚醚多元醇车间" options={['聚醚多元醇车间', '聚醚胺车间'].map((value) => ({ value }))} /></InfoItem>
          <InfoItem label="生产线配置"><Input defaultValue="聚醚多元醇生产线1" /></InfoItem>
          <InfoItem label="设备台账"><Button className="ledger-button" type="primary">查看台账</Button></InfoItem>
        </div>
      </section>
      <section className="info-section">
        <h3>能源参数</h3>
        <div className="info-items">
          <InfoItem label="电价（峰/平/谷）"><Input defaultValue="峰: 1.05元/千瓦时" /></InfoItem>
          <InfoItem label="气价"><Input defaultValue="3.91元/立方米" /></InfoItem>
          <InfoItem label="光伏发电折算系数"><Input defaultValue="1.0" /></InfoItem>
          <InfoItem label="碳排放因子"><Input defaultValue="0.5810吨CO₂/万千瓦时" /></InfoItem>
        </div>
      </section>
    </div>
  );
}

function InfoItem({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="info-item">
      <div className="info-label">{label}</div>
      <div className="info-value">{children}</div>
    </div>
  );
}
