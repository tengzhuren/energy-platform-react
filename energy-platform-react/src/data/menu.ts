import type { MenuItemConfig } from '../types';

export const menuItems: MenuItemConfig[] = [
  { key: 'dashboard', icon: '🏠', label: '数据概览' },
  { key: 'data-management', icon: '📊', label: '基础数据管理' },
  { key: 'energy-query', icon: '🔍', label: '能耗查询' },
  { key: 'annual-energy-query', icon: '📅', label: '年度能耗查询' },
  { key: 'energy-calculation', icon: '📊', label: '能源消费与强度计算' },
  { key: 'energy-strategy', icon: '💡', label: '能源分析与用能策略' },
  { key: 'efficiency-benchmark', icon: '🎯', label: '能效对标' },
  { key: 'energy-flow', icon: '🔄', label: '能流分析' },
  { key: 'efficiency-optimization', icon: '⚙️', label: '能效平衡与优化' },
  { key: 'budget-management', icon: '📈', label: '用能与碳排放预算管理' },
  { key: 'carbon-emission', icon: '🌍', label: '碳排放' },
  { key: 'carbon-footprint', icon: '👣', label: '碳足迹核算' },
  { key: 'supply-chain-carbon', icon: '🔗', label: '供应链碳管理' },
  { key: 'carbon-verification', icon: '✅', label: '碳核查支撑' },
  { key: 'carbon-asset', icon: '💰', label: '碳资产管理' }
];
