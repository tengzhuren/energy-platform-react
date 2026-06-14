import type { EChartsOption } from 'echarts';
import { graphic } from 'echarts';
import { annualEnergyHistory, energyData, months } from '../data/energy';
import { budgetData, carbonData, efficiencyData, energyFlowData, footprintRows, supplyChainRows } from '../data/domain';

type PieDatum = { value: number; name: string; itemStyle: { color: string } };

const axisLine = { lineStyle: { color: 'rgba(0, 153, 255, 0.2)' } };
const splitLine = { lineStyle: { color: 'rgba(0, 153, 255, 0.1)' } };
const axisLabel = { color: '#6b8db3', fontSize: 10 };

const tooltip = {
  backgroundColor: 'rgba(10, 18, 35, 0.95)',
  borderColor: 'rgba(0, 153, 255, 0.3)',
  textStyle: { color: '#fff' },
  valueFormatter: (value: unknown) => (typeof value === 'number' ? value.toFixed(2) : String(value ?? ''))
};

const legend = {
  textStyle: { color: '#b3d1ff', fontSize: 11 },
  top: 5
};

const grid = {
  left: '3%',
  right: '4%',
  bottom: '3%',
  top: '15%',
  containLabel: true
};

const blueGradient = new graphic.LinearGradient(0, 0, 0, 1, [
  { offset: 0, color: 'rgba(0, 153, 255, 0.35)' },
  { offset: 1, color: 'rgba(0, 153, 255, 0.05)' }
]);

const orangeGradient = new graphic.LinearGradient(0, 0, 0, 1, [
  { offset: 0, color: 'rgba(255, 149, 0, 0.35)' },
  { offset: 1, color: 'rgba(255, 149, 0, 0.05)' }
]);

const yellowGradient = new graphic.LinearGradient(0, 0, 0, 1, [
  { offset: 0, color: 'rgba(255, 235, 59, 0.35)' },
  { offset: 1, color: 'rgba(255, 235, 59, 0.05)' }
]);

export function energyTrendOption(): EChartsOption {
  return lineOption(months, [
    { name: '天然气', color: '#ff9500', data: energyData.gas.monthly, area: orangeGradient },
    { name: '用电量', color: '#0099ff', data: energyData.electricity.monthly, area: blueGradient },
    { name: '光伏发电', color: '#ffeb3b', data: energyData.solar.monthly.map((value) => (value === 0 ? null : value)), area: yellowGradient }
  ], '万立方米 / 万千瓦时');
}

export function energyStructureOption(): EChartsOption {
  return doughnutOption('能源结构', [
    { value: 68.71, name: '天然气', itemStyle: { color: '#ff8700' } },
    { value: 24.14, name: '电力', itemStyle: { color: '#2388ff' } },
    { value: 7.05, name: '热力', itemStyle: { color: '#ff4d4f' } },
    { value: 0.11, name: '柴油', itemStyle: { color: '#9aa7b8' } }
  ]);
}

export function queryOption(
  xAxisData: string[],
  electricity: number[],
  gas: number[],
  solar: number[],
  unitName: string
): EChartsOption {
  return lineOption(xAxisData, [
    { name: '天然气', color: '#ff9500', data: gas, area: orangeGradient },
    { name: '用电量', color: '#0099ff', data: electricity, area: blueGradient },
    { name: '光伏发电', color: '#ffeb3b', data: solar, area: yellowGradient }
  ], unitName);
}

export function annualQueryOption(year: number, queryType: 'all' | 'electricity' | 'gas'): EChartsOption {
  const record = annualEnergyHistory[year] ?? annualEnergyHistory[2025];
  const series: NonNullable<EChartsOption['series']> = [];
  if (queryType === 'all' || queryType === 'electricity') {
    series.push({
      name: '用电量',
      type: 'bar',
      barWidth: queryType === 'all' ? '30%' : '50%',
      data: [...record.electricity.monthly, record.electricity.total],
      itemStyle: {
        color: new graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#0099ff' },
          { offset: 1, color: '#0055aa' }
        ]),
        borderRadius: [4, 4, 0, 0]
      },
      label: { show: true, position: 'top', color: '#b3d1ff', fontSize: 10, formatter: formatBarLabel }
    });
  }
  if (queryType === 'all' || queryType === 'gas') {
    series.push({
      name: '天然气',
      type: 'bar',
      barWidth: queryType === 'all' ? '30%' : '50%',
      data: [...record.gas.monthly, record.gas.total],
      itemStyle: {
        color: new graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#ff9500' },
          { offset: 1, color: '#cc6600' }
        ]),
        borderRadius: [4, 4, 0, 0]
      },
      label: { show: true, position: 'top', color: '#ffcc80', fontSize: 10, formatter: formatBarLabel }
    });
  }

  return {
    backgroundColor: 'transparent',
    tooltip: { trigger: 'axis', ...tooltip },
    legend: { ...legend, data: series.map((item) => String(item.name)) },
    grid,
    xAxis: {
      type: 'category',
      data: [...months, '全年'],
      axisLine,
      axisTick: { alignWithLabel: true },
      axisLabel: {
        color: '#6b8db3',
        fontSize: 10,
        formatter: (value: string) => (value === '全年' ? `{bold|${value}}` : value),
        rich: { bold: { color: '#ffeb3b', fontSize: 11, fontWeight: 'bold' } }
      }
    },
    yAxis: { type: 'value', name: '万单位', axisLine, splitLine, axisLabel },
    series
  };
}

function formatBarLabel(params: unknown) {
  const value = (params as { value?: unknown }).value;
  return typeof value === 'number' ? value.toFixed(1) : String(value ?? '');
}

export function consumptionStructureOption(): EChartsOption {
  return energyStructureOption();
}

export function intensityTrendOption(): EChartsOption {
  return lineOption(months, [
    { name: '单位产值能耗', color: '#0099ff', data: [301.8, 302.4, 301.9, 302.1, 302.5, 302.2, 301.7, 302.3, 302, 302.4, 302.1, 302.2], symbol: 'circle' },
    { name: '单位产品能耗', color: '#ff9500', data: [198.3, 198.8, 198.5, 198.9, 198.7, 198.4, 198.6, 198.9, 198.5, 198.8, 198.6, 198.7], symbol: 'diamond' }
  ], '千克标准煤');
}

export function strategyAnalysisOption(): EChartsOption {
  return comboOption(['反应釜搅拌设备', '中和釜搅拌设备', '打料泵', '真空泵'], [
    { name: '实际能耗', type: 'bar', color: '#0099ff', data: [180, 140, 160, 130] },
    { name: '理论能耗', type: 'bar', color: '#ff9500', data: [150, 110, 130, 115] },
    { name: '节能潜力', type: 'line', color: '#52c41a', data: [30, 30, 30, 15] }
  ], '千瓦时');
}

export function benchmarkOption(): EChartsOption {
  return barGroupOption(efficiencyData.indicators, [
    { name: '本厂', data: efficiencyData.current, color: '#0099ff' },
    { name: '行业标杆', data: efficiencyData.benchmark, color: '#ff9500' },
    { name: '最佳实践', data: efficiencyData.bestPractice, color: '#52c41a' }
  ], '指标值');
}

export function energyFlowOption(): EChartsOption {
  return {
    backgroundColor: 'transparent',
    tooltip,
    series: [
      {
        type: 'sankey',
        data: energyFlowData.nodes,
        links: energyFlowData.links,
        left: '6%',
        right: '10%',
        top: '10%',
        bottom: '8%',
        nodeWidth: 28,
        nodeGap: 16,
        layoutIterations: 32,
        label: {
          color: '#ffffff',
          fontSize: 14,
          fontWeight: 600,
          textBorderColor: 'rgba(0, 0, 0, 0.75)',
          textBorderWidth: 2
        },
        lineStyle: { color: 'gradient', curveness: 0.45, opacity: 0.52 },
        itemStyle: { borderColor: 'rgba(0, 153, 255, 0.85)', borderWidth: 1 }
      }
    ]
  };
}

export function balanceOption(): EChartsOption {
  return barGroupOption(['反应釜搅拌设备', '中和釜搅拌设备', '打料泵', '真空泵'], [
    { name: '输入', data: [145, 126, 92, 88], color: '#0099ff' },
    { name: '输出', data: [134, 117, 86, 81], color: '#52c41a' },
    { name: '损耗', data: [11, 9, 6, 7], color: '#ff4d4f' }
  ], '千瓦时');
}

export function optimizationPotentialOption(): EChartsOption {
  return stackedBarOption(['设备改造', '余热回收', '智能控制'], [
    { name: '节能潜力', data: [150, 120, 80], color: '#52c41a' },
    { name: '已实现', data: [100, 80, 50], color: '#0099ff' },
    { name: '待实现', data: [50, 40, 30], color: '#ff9500' }
  ], '吨标准煤');
}

export function budgetExecutionOption(): EChartsOption {
  const budget = budgetData.total.monthlyBudget;
  const actual = [488.2, 502.6, 496.4, 507.3, 491.8, 500.9, 492, 506, 497, 511, 488, 500.6];
  return comboOption(months, [
    { name: '预算', type: 'line', color: '#0099ff', data: actual.map(() => budget) },
    { name: '实际', type: 'line', color: '#52c41a', data: actual },
    { name: '偏差', type: 'bar', color: '#5b7ee5', data: actual.map((value) => Number((value - budget).toFixed(2))) }
  ], '万元');
}

export function carbonBudgetOption(): EChartsOption {
  const average = budgetData.carbon.monthlyAverage;
  return lineOption(months, [
    { name: '碳排放预算', color: '#0099ff', data: months.map(() => average) },
    { name: '实际碳排放', color: '#52c41a', data: [1638.2, 1641.6, 1636.3, 1643.8, 1635.9, 1640.7, 1628.4, 1642.2, 1639.8, 1644.5, 1637.1, 1635.9] }
  ], '吨CO₂');
}

export function carbonTrendOption(): EChartsOption {
  const totalEmission = [1585.3, 1638.4, 1662.1, 1644.6, 1681.9, 1619.7, 1657.2, 1675.1, 1628.9, 1668.5, 1641.6, 1641.902];
  return comboOption(months, [
    { name: '电力', type: 'bar', color: '#0099ff', data: [382.69, 395.51, 401.23, 397.01, 406.01, 391, 400.05, 404.37, 393.22, 402.78, 396.28, 396.36] },
    { name: '燃气', type: 'bar', color: '#ff9500', data: [1089.26, 1125.74, 1142.03, 1130, 1155.63, 1112.9, 1138.66, 1150.96, 1119.22, 1146.43, 1127.94, 1128.15] },
    { name: '总碳排放', type: 'line', color: '#52c41a', data: totalEmission }
  ], '吨CO₂');
}

export function carbonStructureOption(): EChartsOption {
  return doughnutOption('碳排放结构', [
    { value: 4766.49, name: '电力', itemStyle: { color: '#0099ff' } },
    { value: 13566.93, name: '燃气', itemStyle: { color: '#ff9500' } },
    { value: 1411.78, name: '其他', itemStyle: { color: '#9aa7b8' } }
  ]);
}

export function footprintOption(): EChartsOption {
  const rows = footprintRows.filter((item) => item.stage !== '合计');
  return barGroupOption(rows.map((item) => item.stage), [
    { name: '聚醚多元醇', data: rows.map((item) => item.footprint), color: '#0099ff' }
  ], 'kgCO₂/t');
}

export function supplyChainOption(): EChartsOption {
  const colors = ['#0099ff', '#52c41a', '#ff9500', '#ffeb3b', '#8a5cff', '#00d4ff'];
  return lineOption(months, supplyChainRows.map((item, index) => ({
    name: item.name,
    color: colors[index],
    data: item.monthly
  })), '吨CO₂');
}

function lineOption(
  xData: string[],
  series: Array<{ name: string; color: string; data: Array<number | null>; area?: unknown; symbol?: string }>,
  unitName: string
): EChartsOption {
  return {
    backgroundColor: 'transparent',
    tooltip: { trigger: 'axis', ...tooltip },
    legend: { ...legend, data: series.map((item) => item.name) },
    grid,
    xAxis: { type: 'category', boundaryGap: false, data: xData, axisLine, axisLabel },
    yAxis: { type: 'value', name: unitName, axisLine, splitLine, axisLabel },
    series: series.map((item) => ({
      name: item.name,
      type: 'line',
      smooth: true,
      symbol: item.symbol ?? 'circle',
      symbolSize: item.symbol ? 7 : 5,
      data: item.data,
      itemStyle: { color: item.color },
      areaStyle: item.area ? { color: item.area } : undefined
    }))
  };
}

function doughnutOption(name: string, data: PieDatum[]): EChartsOption {
  return {
    backgroundColor: 'transparent',
    tooltip: { trigger: 'item', ...tooltip },
    legend: { orient: 'vertical', right: '5%', top: 'center', textStyle: { color: '#b3d1ff', fontSize: 11 } },
    series: [
      {
        name,
        type: 'pie',
        radius: ['40%', '70%'],
        center: ['38%', '50%'],
        avoidLabelOverlap: true,
        label: {
          show: true,
          color: '#d8ecff',
          fontSize: 11,
          formatter: '{b}\n{d}%'
        },
        labelLine: {
          show: true,
          length: 10,
          length2: 8,
          lineStyle: { color: 'rgba(179, 209, 255, 0.75)' }
        },
        itemStyle: { borderRadius: 8, borderColor: 'rgba(10, 18, 35, 0.95)', borderWidth: 2 },
        data
      }
    ]
  };
}

function barGroupOption(
  xData: string[],
  groups: Array<{ name: string; data: number[]; color: string }>,
  unitName: string
): EChartsOption {
  return {
    backgroundColor: 'transparent',
    tooltip: { trigger: 'axis', ...tooltip },
    legend: { ...legend, data: groups.map((item) => item.name) },
    grid,
    xAxis: { type: 'category', data: xData, axisLine, axisLabel },
    yAxis: { type: 'value', name: unitName, axisLine, splitLine, axisLabel },
    series: groups.map((item) => ({
      name: item.name,
      type: 'bar',
      data: item.data,
      barWidth: groups.length === 1 ? '42%' : undefined,
      itemStyle: {
        color: new graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: item.color },
          { offset: 1, color: 'rgba(0, 45, 90, 0.7)' }
        ]),
        borderRadius: [4, 4, 0, 0]
      }
    }))
  };
}

function stackedBarOption(
  xData: string[],
  groups: Array<{ name: string; data: number[]; color: string }>,
  unitName: string
): EChartsOption {
  return {
    backgroundColor: 'transparent',
    tooltip: { trigger: 'axis', ...tooltip },
    legend: { ...legend, data: groups.map((item) => item.name) },
    grid,
    xAxis: { type: 'category', data: xData, axisLine, axisLabel },
    yAxis: { type: 'value', name: unitName, axisLine, splitLine, axisLabel },
    series: groups.map((item) => ({
      name: item.name,
      type: 'bar',
      stack: 'total',
      data: item.data,
      barWidth: '36%',
      itemStyle: {
        color: item.color,
        borderColor: 'rgba(10, 18, 35, 0.9)',
        borderWidth: 1,
        borderRadius: item.name === groups[groups.length - 1].name ? [4, 4, 0, 0] : 0
      }
    }))
  };
}

function comboOption(
  xData: string[],
  groups: Array<{ name: string; type: 'line' | 'bar'; data: number[]; color: string }>,
  unitName: string
): EChartsOption {
  return {
    backgroundColor: 'transparent',
    tooltip: { trigger: 'axis', ...tooltip },
    legend: { ...legend, data: groups.map((item) => item.name) },
    grid,
    xAxis: { type: 'category', data: xData, axisLine, axisLabel },
    yAxis: { type: 'value', name: unitName, axisLine, splitLine, axisLabel },
    series: groups.map((item) => ({
      name: item.name,
      type: item.type,
      smooth: item.type === 'line',
      data: item.data,
      itemStyle: { color: item.color },
      areaStyle: item.type === 'line'
        ? {
            color: new graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: `${item.color}33` },
              { offset: 1, color: `${item.color}08` }
            ])
          }
        : undefined
    }))
  };
}
