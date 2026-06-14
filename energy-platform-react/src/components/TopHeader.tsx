import { UserOutlined } from '@ant-design/icons';

export function TopHeader() {
  return (
    <header className="top-header">
      <div className="header-left">
        <div className="logo">
          <span className="logo-icon">⚡️</span>
          <span className="logo-text">尚正新材料能耗管理平台</span>
        </div>
      </div>
      <div className="header-center">实时能耗数据监控</div>
      <div className="header-right">
        <div className="user-info">
          <UserOutlined className="user-avatar" />
          <span>管理员</span>
        </div>
        <div className="system-status">
          <span className="status-dot" />
          <span>系统运行正常</span>
        </div>
      </div>
    </header>
  );
}
