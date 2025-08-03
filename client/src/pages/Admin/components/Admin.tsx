// AdminPage.tsx
import { Sidebar } from './SideBar';
import { CreateZoneForm } from '@/features/create-zone/components/createZone';
// import EditZoneForm from '@/features/edit-zone';
// import ZonesTable from '@/features/zones';
// import SettingsScreen from '@/features/settings';
import { Layout } from 'antd';
import { useState } from 'react';

const { Content } = Layout;

const screens = {
  create: <CreateZoneForm />,
  edit: null ,
  zones: null,
  settings: null,
};

export  function AdminPage() {
  const [tab, setTab] = useState<'create' | 'edit' | 'zones' | 'settings'>(
    'create'
  );

  return (
    <Layout style={{ background: '#262935', minHeight: '100vh' }}>
      <Sidebar activeKey={tab} onChange={setTab} />

      <Content style={{ padding: 24, minHeight: '100vh' }}>
        {screens[tab]}
      </Content>
    </Layout>
  );
}
