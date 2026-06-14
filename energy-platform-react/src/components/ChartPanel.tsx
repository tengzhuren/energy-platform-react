import { FullscreenOutlined, ReloadOutlined } from '@ant-design/icons';
import type { EChartsOption, EChartsType } from 'echarts';
import * as echarts from 'echarts';
import { useEffect, useRef } from 'react';
import type { ChartPanelProps } from '../types';
import { PanelCard } from './PanelCard';

interface ChartProps {
  option: EChartsOption;
  large?: boolean;
}

function Chart({ option, large }: ChartProps) {
  const domRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<EChartsType | null>(null);

  useEffect(() => {
    if (!domRef.current) return;
    chartRef.current = echarts.init(domRef.current);

    const resize = () => chartRef.current?.resize();
    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('resize', resize);
      chartRef.current?.dispose();
      chartRef.current = null;
    };
  }, []);

  useEffect(() => {
    chartRef.current?.setOption(option, true);
    window.setTimeout(() => chartRef.current?.resize(), 0);
  }, [option]);

  return <div className={`chart-container ${large ? 'large' : ''}`} ref={domRef} />;
}

export function ChartPanel({ title, option, className, large, actions }: ChartPanelProps) {
  const defaultActions = (
    <>
      <button className="icon-action" type="button" aria-label="刷新">
        <ReloadOutlined />
      </button>
      <button className="icon-action" type="button" aria-label="全屏">
        <FullscreenOutlined />
      </button>
    </>
  );

  return (
    <PanelCard title={title} actions={actions ?? defaultActions} className={`chart-panel ${className ?? ''}`}>
      <Chart option={option} large={large} />
    </PanelCard>
  );
}
