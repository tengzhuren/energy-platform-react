export const carbonData = {
  purchasedPowerHeat: { total: -1049.398 },
  fossilFuel: { total: 20794.6 },
  total: { emission: 19745.202, monthlyAverage: 1645.4335, intensity: 12.8 }
};

export const efficiencyData = {
  indicators: ['能源效率', '设备利用率', '能源成本占比'],
  current: [87.5, 82.3, 15.2],
  benchmark: [92, 88, 12.8],
  bestPractice: [95, 92, 10.5]
};

export const budgetData = {
  total: { monthlyBudget: 500, monthlyActual: 496.13, energyPercentage: 99.2 },
  carbon: { monthlyAverage: 1645.4335, monthlyActual: 1638.2, percentage: 99.6 }
};

export const energyFlowData = {
  nodes: [
    { name: '输入能源', itemStyle: { color: '#0099ff' } },
    { name: '工艺装置用能', itemStyle: { color: '#52c41a' } },
    { name: '公辅系统用能', itemStyle: { color: '#ff9500' } },
    { name: '转换损耗', itemStyle: { color: '#ff4d4f' } },
    { name: '直接排放', itemStyle: { color: '#ffeb3b' } }
  ],
  links: [
    { source: '输入能源', target: '工艺装置用能', value: 720 },
    { source: '输入能源', target: '公辅系统用能', value: 95 },
    { source: '输入能源', target: '转换损耗', value: 58 },
    { source: '工艺装置用能', target: '直接排放', value: 720 },
    { source: '公辅系统用能', target: '直接排放', value: 95 },
    { source: '转换损耗', target: '直接排放', value: 58 }
  ]
};

export const carbonAssetData = {
  allowance: { total: 19745.202, allocated: 19745.202, remaining: 0 },
  trading: { available: 19745.202, price: 82, value: 161.91 },
  reduction: { achieved: 12.3, target: 12.3, progress: 100 },
  renewableShare: 0.24
};

export const benchmarkRows = [
  { name: '能源效率', current: '87.5%', benchmark: '92.0%', best: '95.0%', gap: '-4.5%' },
  { name: '设备利用率', current: '82.3%', benchmark: '88.0%', best: '92.0%', gap: '-5.7%' },
  { name: '能源成本占比', current: '15.2%', benchmark: '12.8%', best: '10.5%', gap: '2.4%' }
];

export const footprintRows = [
  { product: '聚醚多元醇', stage: '原材料获取加工', footprint: 1057.61 },
  { product: '聚醚多元醇', stage: '原材料运输', footprint: 2.7 },
  { product: '聚醚多元醇', stage: '产品生产', footprint: 91.91 },
  { product: '聚醚多元醇', stage: '合计', footprint: 1152.22 }
];

export const supplyChainRows = [
  { name: '无棣鑫岳化工集团有限公司', emission: 245, ratio: '23.17%', monthly: [17, 18, 19, 18, 20, 21, 20, 22, 21, 22, 23, 24] },
  { name: '抚顺新鑫化学有限公司', emission: 214, ratio: '20.23%', monthly: [15, 16, 17, 16, 17, 18, 17, 19, 18, 19, 20, 22] },
  { name: '山东南京新化原化学有限公司', emission: 183, ratio: '17.30%', monthly: [13, 14, 15, 14, 15, 15, 15, 16, 15, 17, 17, 17] },
  { name: '丰益高分子材料（连云港）有限公司', emission: 152, ratio: '14.37%', monthly: [11, 12, 12, 12, 12, 13, 12, 13, 13, 14, 14, 14] },
  { name: '江苏三木化工股份有限公司', emission: 121, ratio: '11.44%', monthly: [9, 9, 10, 9, 10, 10, 10, 10, 10, 11, 11, 12] },
  { name: '宁夏百川科技有限公司', emission: 90, ratio: '8.51%', monthly: [6, 7, 7, 7, 7, 7, 8, 7, 8, 8, 9, 9] }
];

export const quotaRows = [
  { name: '聚醚多元醇车间用电定额', target: '聚醚多元醇车间', energyType: '电力', value: 383, unit: '千瓦时/吨', status: '启用' },
  { name: '聚醚胺车间天然气定额', target: '聚醚胺车间', energyType: '天然气', value: 116, unit: '立方米/吨', status: '启用' }
];
