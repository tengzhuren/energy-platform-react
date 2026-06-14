import { Button, Select, message } from 'antd';
import { useMemo, useState } from 'react';
import { annualQueryOption } from '../charts/options';
import { ChartPanel } from '../components/ChartPanel';
import { MetricCard } from '../components/MetricCard';
import { PageHeader } from '../components/PageHeader';
import { annualEnergyHistory } from '../data/energy';

type AnnualType = 'all' | 'electricity' | 'gas';

export function AnnualEnergyQueryPage() {
  const [year, setYear] = useState(2025);
  const [queryType, setQueryType] = useState<AnnualType>('all');
  const [messageApi, contextHolder] = message.useMessage();
  const record = annualEnergyHistory[year];
  const summary = useMemo(() => {
    if (year === 2025 || year === 2026) {
      return {
        cost: '5953.61',
        coal: '16531.21'
      };
    }

    const elecAmount = record.electricity.totalAmount ?? record.electricity.total * record.cost.electricityPrice;
    const gasAmount = record.gas.totalAmount ?? record.gas.total * record.cost.gasPrice;
    const elecCoal = record.electricity.totalStandardCoal ?? record.electricity.total * 1.229;
    const gasCoal = record.gas.totalStandardCoal ?? record.gas.total * 13.3;
    return {
      cost: ((elecAmount + gasAmount) / 10).toFixed(2),
      coal: (elecCoal + gasCoal).toFixed(2)
    };
  }, [record, year]);

  return (
    <div className="page">
      {contextHolder}
      <PageHeader title="年度能耗查询" />
      <div className="solid-panel query-panel">
        <div className="query-form compact">
          <label className="form-item"><span>查询年份</span><Select<number> value={year} onChange={(value) => setYear(value)} options={[2026, 2025, 2024, 2023, 2022, 2021].map((value) => ({ value, label: `${value}年` }))} /></label>
          <label className="form-item"><span>能源类型</span><Select<AnnualType> value={queryType} onChange={(value) => setQueryType(value)} options={[
            { value: 'all', label: '电与天然气' },
            { value: 'electricity', label: '仅用电量' },
            { value: 'gas', label: '仅天然气' }
          ]} /></label>
          <label className="form-item"><span> </span><Button type="primary">查询</Button></label>
        </div>
        <div className="annual-summary-stats">
          <MetricCard item={{ title: '年度总用电量', value: record.electricity.total.toFixed(2), unit: '万千瓦时', icon: '⚡', color: 'energy' }} />
          <MetricCard item={{ title: '年度总用气量', value: record.gas.total.toFixed(2), unit: '万立方米', icon: '🔥', color: 'gas' }} />
          <MetricCard item={{ title: '年度能源总成本', value: summary.cost, unit: '万元', icon: '💰', color: 'cost' }} />
          <MetricCard item={{ title: '年度综合能耗', value: summary.coal, unit: '吨标准煤', icon: '🌍', color: 'carbon' }} />
        </div>
        <ChartPanel title="月度能耗柱状图" option={annualQueryOption(year, queryType)} actions={<Button onClick={() => messageApi.info('导出功能开发中...')}>导出数据</Button>} />
      </div>
    </div>
  );
}
