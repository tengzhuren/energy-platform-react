import { DatePicker } from 'antd';
import dayjs from 'dayjs';
import { useEffect, useMemo, useState } from 'react';
import { energyStructureOption, energyTrendOption } from '../charts/options';
import { ChartPanel } from '../components/ChartPanel';
import { MetricCard } from '../components/MetricCard';
import { PanelCard } from '../components/PanelCard';
import { energyData, updateRealTimeData } from '../data/energy';
import type { RealtimeEnergyData } from '../types';

export function DashboardPage() {
  const [realTime, setRealTime] = useState<RealtimeEnergyData>(() => updateRealTimeData());
  const trendOption = useMemo(() => energyTrendOption(), []);
  const structureOption = useMemo(() => energyStructureOption(), []);

  useEffect(() => {
    const timer = window.setInterval(() => setRealTime(updateRealTimeData()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const metrics = useMemo(
    () => [
      { title: '总用电量', value: energyData.electricity.total, unit: '万千瓦时', icon: '⚡', color: 'energy' as const, change: '同比增长 3.2%' },
      { title: '用气量', value: energyData.gas.total, unit: '万立方米', icon: '🔥', color: 'gas' as const, change: '同比增长 2.8%' },
      { title: '耗热量', value: energyData.heat.total, unit: '兆焦', icon: '♨️', color: 'cost' as const, change: '同比增长1.3%' },
      { title: '柴油', value: energyData.diesel.total, unit: '吨', icon: '⛽', color: 'default' as const, change: '同比增长2.2%' },
      { title: '光伏', value: energyData.solar.total, unit: '万千瓦时', icon: '☀️', color: 'solar' as const },
      { title: '能源成本', value: energyData.cost.total, unit: '万元', icon: '💰', color: 'cost' as const, change: '同比增长1.7%' },
      { title: '综合能耗', value: energyData.cost.standardCoal, unit: '吨标准煤', icon: '🌍', color: 'carbon' as const, change: '同比增长3.1%' },
      { title: '能源效率', value: energyData.efficiency.toFixed(2), unit: '%', icon: '⚡', color: 'efficiency' as const, change: '效率提升 2.8%' }
    ],
    []
  );

  return (
    <div className="page dashboard-page">
      <div className="dashboard-toolbar">
        <label className="dashboard-time-filter">
          <span>时间范围</span>
          <DatePicker.RangePicker
            allowClear={false}
            defaultValue={[dayjs('2025-01-01'), dayjs('2025-12-31')]}
          />
        </label>
      </div>

      <div className="dashboard-stats">{metrics.map((item) => <MetricCard key={item.title} item={item} />)}</div>

      <PanelCard
        title="实时能耗监控"
        className="realtime-panel"
        actions={
          <span className="real-time-indicator">
            <span className="indicator-dot" />
            实时数据更新中
          </span>
        }
      >
        <div className="realtime-stats">
          <RealtimeItem label="当前用电量" value={realTime.electricity.toFixed(2)} unit="万千瓦时" change="较前值 +1.2%" />
          <RealtimeItem label="当前用气量" value={realTime.gas.toFixed(2)} unit="万立方米" change="较前值 +0.8%" />
          <RealtimeItem label="当前光伏发电量" value={realTime.solar.toFixed(2)} unit="万千瓦时" />
        </div>
      </PanelCard>

      <div className="dashboard-charts">
        <ChartPanel title="能源消耗趋势分析" option={trendOption} />
        <ChartPanel title="能源结构与消费占比" option={structureOption} />
      </div>
    </div>
  );
}

function RealtimeItem({ label, value, unit, change }: { label: string; value: string; unit: string; change?: string }) {
  return (
    <div className="realtime-stat-item">
      <div className="realtime-label">{label}</div>
      <div className="realtime-value">
        <span className="value-number">{value}</span>
        <span className="value-unit">{unit}</span>
      </div>
      {change ? <div className="realtime-change">↑ {change}</div> : null}
    </div>
  );
}
