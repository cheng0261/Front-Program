'use client'

import { type ReactNode, useState } from 'react'
import ShowMenu from '../../components/ShowMenu'
import { Layout } from 'antd';
const { Sider } = Layout;

interface AppLayoutProps {
  children: ReactNode
}

export default function AppLayout({ children }: AppLayoutProps) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <Layout>
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
        width={220}
      >
        <ShowMenu collapsed={collapsed} />
      </Sider>
      <Layout>
        {children}
      </Layout>
    </Layout>
  )
}
