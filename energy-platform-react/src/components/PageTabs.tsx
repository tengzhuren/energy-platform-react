import { Tabs } from 'antd';
import type { PageTabItem } from '../types';

interface PageTabsProps {
  items: PageTabItem[];
}

export function PageTabs({ items }: PageTabsProps) {
  return <Tabs className="page-tabs" items={items.map((item) => ({ key: item.key, label: item.label, children: item.children }))} />;
}
