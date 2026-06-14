import type { PageKey } from '../types';
import { menuItems } from '../data/menu';

interface SidebarProps {
  activeKey: PageKey;
  onChange: (key: PageKey) => void;
}

export function Sidebar({ activeKey, onChange }: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="menu-title">业务功能</div>
      <nav className="menu-items">
        {menuItems.map((item) => (
          <button
            className={`menu-item ${activeKey === item.key ? 'active' : ''}`}
            key={item.key}
            type="button"
            onClick={() => onChange(item.key)}
          >
            <span className="menu-icon">{item.icon}</span>
            <span className="menu-text">{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}
