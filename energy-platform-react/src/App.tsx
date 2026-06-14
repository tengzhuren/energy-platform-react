import { ConfigProvider, theme } from 'antd';
import type { ReactElement } from 'react';
import { useMemo, useState } from 'react';
import { AppShell } from './components/AppShell';
import { menuItems } from './data/menu';
import {
  AnnualEnergyQueryPage,
  BudgetManagementPage,
  CarbonAssetPage,
  CarbonEmissionPage,
  CarbonFootprintPage,
  CarbonVerificationPage,
  DashboardPage,
  DataManagementPage,
  EfficiencyBenchmarkPage,
  EfficiencyOptimizationPage,
  EnergyCalculationPage,
  EnergyFlowPage,
  EnergyQueryPage,
  EnergyStrategyPage,
  SupplyChainCarbonPage
} from './pages';
import type { PageKey } from './types';

const pages: Record<PageKey, ReactElement> = {
  dashboard: <DashboardPage />,
  'data-management': <DataManagementPage />,
  'energy-query': <EnergyQueryPage />,
  'annual-energy-query': <AnnualEnergyQueryPage />,
  'energy-calculation': <EnergyCalculationPage />,
  'energy-strategy': <EnergyStrategyPage />,
  'efficiency-benchmark': <EfficiencyBenchmarkPage />,
  'energy-flow': <EnergyFlowPage />,
  'efficiency-optimization': <EfficiencyOptimizationPage />,
  'budget-management': <BudgetManagementPage />,
  'carbon-emission': <CarbonEmissionPage />,
  'carbon-footprint': <CarbonFootprintPage />,
  'supply-chain-carbon': <SupplyChainCarbonPage />,
  'carbon-verification': <CarbonVerificationPage />,
  'carbon-asset': <CarbonAssetPage />
};

export default function App() {
  const [activeKey, setActiveKey] = useState<PageKey>('dashboard');
  const activeLabel = useMemo(() => menuItems.find((item) => item.key === activeKey)?.label, [activeKey]);

  return (
    <ConfigProvider
      theme={{
        algorithm: theme.darkAlgorithm,
        token: {
          colorPrimary: '#0099ff',
          colorInfo: '#0099ff',
          colorBgBase: '#0a1223',
          colorBgContainer: 'rgba(10, 18, 35, 0.9)',
          colorBorder: 'rgba(0, 153, 255, 0.2)',
          colorText: '#ffffff',
          colorTextSecondary: '#b3d1ff',
          borderRadius: 6,
          fontFamily: '"Microsoft YaHei", "PingFang SC", "Helvetica Neue", sans-serif'
        }
      }}
    >
      <AppShell activeKey={activeKey} onChange={setActiveKey}>
        <div aria-label={activeLabel}>{pages[activeKey]}</div>
      </AppShell>
    </ConfigProvider>
  );
}
