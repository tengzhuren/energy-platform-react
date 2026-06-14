import { Button, DatePicker, Select, message } from 'antd';
import dayjs from 'dayjs';
import type { ReactNode } from 'react';
import { useMemo, useState } from 'react';
import { energyTrendOption, queryOption } from '../charts/options';
import { ChartPanel } from '../components/ChartPanel';
import { PageHeader } from '../components/PageHeader';
import { energyData, generateDailyData, generateHourlyData, months } from '../data/energy';

type TimeRange = 'hour' | 'day' | 'month' | 'year';
type QueryType = 'electricity' | 'gas' | 'solar' | 'all';

export function EnergyQueryPage() {
  const [timeRange, setTimeRange] = useState<TimeRange>('month');
  const [queryType, setQueryType] = useState<QueryType>('all');
  const [messageApi, contextHolder] = message.useMessage();

  const chartOption = useMemo(() => {
    const hourly = generateHourlyData();
    const daily = generateDailyData();
    if (timeRange === 'hour') {
      return queryOption(hourly.map((item) => item.time), hourly.map((item) => item.electricity), hourly.map((item) => item.gas), hourly.map((item) => item.solar), '万千瓦时/万立方米');
    }
    if (timeRange === 'day') {
      return queryOption(daily.map((item) => item.date.slice(5)), daily.map((item) => item.electricity), daily.map((item) => item.gas), daily.map((item) => item.solar), '万千瓦时/万立方米');
    }
    if (timeRange === 'month') {
      return energyTrendOption();
    }
    return queryOption(['2025年'], [energyData.electricity.total], [energyData.gas.total], [energyData.solar.total], '万千瓦时/万立方米');
  }, [timeRange]);

  return (
    <div className="page">
      {contextHolder}
      <PageHeader title="能耗查询" />
      <div className="solid-panel query-panel">
        <div className="query-form">
          <FormItem label="查询类型">
            <Select<QueryType> value={queryType} onChange={(value) => setQueryType(value)} options={[
              { value: 'electricity', label: '用电量' },
              { value: 'gas', label: '用气量' },
              { value: 'solar', label: '光伏发电' },
              { value: 'all', label: '综合能耗' }
            ]} />
          </FormItem>
          <FormItem label="时间范围">
            <Select<TimeRange> value={timeRange} onChange={(value) => setTimeRange(value)} options={[
              { value: 'hour', label: '按小时' },
              { value: 'day', label: '按日' },
              { value: 'month', label: '按月' },
              { value: 'year', label: '按年' }
            ]} />
          </FormItem>
          <FormItem label="开始时间"><DatePicker defaultValue={dayjs('2025-01-01')} /></FormItem>
          <FormItem label="结束时间"><DatePicker defaultValue={dayjs('2025-12-31')} /></FormItem>
          <FormItem label=" "><Button type="primary">查询</Button></FormItem>
        </div>
        <ChartPanel title="查询结果" option={chartOption} actions={<Button onClick={() => messageApi.info('导出功能开发中...')}>导出数据</Button>} />
      </div>
    </div>
  );
}

function FormItem({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="form-item">
      <span>{label}</span>
      {children}
    </label>
  );
}
