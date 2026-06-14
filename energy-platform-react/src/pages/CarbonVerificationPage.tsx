import { Progress } from 'antd';
import { MetricCard } from '../components/MetricCard';
import { PageHeader } from '../components/PageHeader';
import { PageTabs } from '../components/PageTabs';
import { StatusBadge } from '../components/StatusBadge';

export function CarbonVerificationPage() {
  return (
    <div className="page">
      <PageHeader title="碳核查支撑" />
      <div className="solid-panel verification-panel">
        <div className="verification-stats">
          <MetricCard item={{ title: '核查进度', value: 78, unit: '%', icon: '✅', progress: 78 }} />
          <MetricCard item={{ title: '核查项完成', value: 86, unit: '/110', icon: '📋' }} />
          <MetricCard item={{ title: '数据完整性', value: 95, unit: '%', icon: '🔍' }} />
        </div>
        <PageTabs
          items={[
            { key: 'checklist', label: '核查清单', children: <Checklist /> },
            { key: 'data-prepare', label: '核查数据准备', children: <DataPrepare /> },
            { key: 'simulation', label: '核查模拟', children: <Simulation /> },
            { key: 'suggestions', label: '整改建议', children: <Suggestions /> }
          ]}
        />
      </div>
    </div>
  );
}

function Checklist() {
  const rows = [
    ['能源消耗数据收集', '已完成'],
    ['碳排放因子确认', '已完成'],
    ['碳排放计算', '已完成'],
    ['数据审核与验证', '进行中'],
    ['报告编制', '待开始']
  ];
  return <div className="checklist">{rows.map(([text, status]) => <div className={`checklist-item ${status === '已完成' ? 'completed' : status === '进行中' ? 'in-progress' : ''}`} key={text}><span className="checklist-checkbox">{status === '已完成' ? '✓' : '○'}</span><span>{text}</span><StatusBadge status={status} /></div>)}</div>;
}

function DataPrepare() {
  return (
    <div className="data-prepare-panel">
      <DataCategory title="基础数据" items={[['📊', '能源消耗台账', '已完整'], ['📈', '生产数据', '已完整'], ['📋', '设备台账', '部分完整']]} />
      <DataCategory title="排放因子" items={[['⚡', '电力排放因子', '已确认'], ['🔥', '天然气排放因子', '已确认']]} />
    </div>
  );
}

function DataCategory({ title, items }: { title: string; items: string[][] }) {
  return (
    <section className="data-category">
      <h3>{title}</h3>
      {items.map(([icon, name, status]) => <div className="data-item" key={name}><span>{icon}</span><span>{name}</span><StatusBadge status={status} /></div>)}
    </section>
  );
}

function Simulation() {
  return (
    <div className="simulation-panel">
      <div className="simulation-stat"><span>模拟核查结果</span><strong>通过</strong></div>
      <div className="issue-item warning">⚠️ 部分数据缺少溯源信息</div>
      <div className="issue-item info">ℹ️ 建议补充3月份的设备运行记录</div>
      <Progress percent={78} strokeColor={{ from: '#0099ff', to: '#00d4ff' }} />
    </div>
  );
}

function Suggestions() {
  return (
    <div className="suggestions-list">
      <Suggestion priority="高优先级" title="完善数据溯源体系" content="建议为所有关键能耗数据添加原始计量记录链接，确保数据可追溯。" />
      <Suggestion priority="中优先级" title="补充设备运行记录" content="完善主要生产设备的运行时间记录，便于更精确的碳排放计算。" />
      <Suggestion priority="低优先级" title="优化数据采集频率" content="建议将部分关键设备的数据采集频率从日提升至小时级。" />
    </div>
  );
}

function Suggestion({ priority, title, content }: { priority: string; title: string; content: string }) {
  return <div className="suggestion-item"><div className="suggestion-header"><StatusBadge status={priority} /><strong>{title}</strong></div><p>{content}</p></div>;
}
