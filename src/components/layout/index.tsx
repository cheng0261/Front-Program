// import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import ShowMenu from '../../components/ShowMenu'
// import InfoShow from '../../components/InfoShow'
import { Layout } from 'antd';
const { Sider } = Layout;


export default function HomePage() {
  return (
    <Layout>
      <Sider>
        <ShowMenu />
      </Sider>
      <Layout>
        <Outlet />
        {/* <InfoShow /> */}
      </Layout>
    </Layout>
  )
}
