import type { ReactNode } from 'react';
import type { EChartsOption } from 'echarts';

export type PageKey =
  | 'dashboard'
  | 'data-management'
  | 'energy-query'
  | 'annual-energy-query'
  | 'energy-calculation'
  | 'energy-strategy'
  | 'efficiency-benchmark'
  | 'energy-flow'
  | 'efficiency-optimization'
  | 'budget-management'
  | 'carbon-emission'
  | 'carbon-footprint'
  | 'supply-chain-carbon'
  | 'carbon-verification'
  | 'carbon-asset';

export interface MenuItemConfig {
  key: PageKey;
  icon: string;
  label: string;
}

export interface MetricItem {
  title: string;
  value: string | number;
  unit?: string;
  icon?: string;
  color?: 'energy' | 'gas' | 'solar' | 'cost' | 'carbon' | 'efficiency' | 'default';
  change?: string;
  positive?: boolean;
  neutral?: boolean;
  progress?: number;
}

export interface EnergySeries {
  total: number;
  monthly: number[];
  amount?: number[];
  totalAmount?: number;
  standardCoal?: number[];
  totalStandardCoal?: number;
}

export interface AnnualEnergyRecord {
  electricity: EnergySeries;
  gas: EnergySeries;
  cost: {
    electricityPrice: number;
    gasPrice: number;
  };
}

export interface RealtimeEnergyData {
  electricity: number;
  gas: number;
  solar: number;
  timestamp: Date;
}

export interface ChartPanelProps {
  title: string;
  option: EChartsOption;
  className?: string;
  large?: boolean;
  actions?: ReactNode;
}

export interface PageTabItem {
  key: string;
  label: string;
  children: ReactNode;
}
