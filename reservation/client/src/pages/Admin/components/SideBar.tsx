import { useState } from 'react';
import { Layout, Menu } from 'antd';
import {
  UserOutlined,
  SettingOutlined,
  PlusOutlined,
    EditOutlined,
  WindowsOutlined
} from '@ant-design/icons';

const { Sider } = Layout;

// Sidebar.tsx
type Props = {
  activeKey: string;
  onChange: (k: 'create' | 'edit' | 'zones' | 'settings') => void;
};

export const Sidebar = ({ activeKey, onChange }: Props) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Sider
      width={220}
      collapsible
      collapsed={collapsed}
      onCollapse={setCollapsed}
      style={{ background: '#1f2633', minHeight: '100vh' }}
    >
      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[activeKey]}
        onClick={(e) => onChange(e.key as any)}   
        items={[
          { key: 'create',   icon: <PlusOutlined />,    label: 'Создание'      },
          { key: 'edit',     icon: <EditOutlined />,    label: 'Редактирование'},
          { key: 'zones',    icon: <WindowsOutlined />,    label: 'Зоны'          },
          { key: 'settings', icon: <SettingOutlined />, label: 'Settings'      },
        ]}
      />
    </Sider>
  );
};

