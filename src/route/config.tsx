import Layout from '../components/layout' // 这里引入的 Layout 是 src/components/layout/index.tsx 中的默认导出组件
import UserDetailPage from '../pages/users'
import CompanyDetailPage from '../pages/companies'
import echartsTest from '../pages/echartsTest'
import HomePage from '../pages/home'

/**
 * 路由配置表：新增路由在此追加一项即可。
 *
 * 页面路由：{ path, Component }
 * 重定向：{ path, redirect } — redirect 为目标路径字符串
 */
export const routeConfig = [
  {
    path: '/',
    Component: Layout,
    children: [
      {
        index: true,
        Component: HomePage
      },
      {
        path: '/users/:userId',
        Component: UserDetailPage
      },
      {
        path: '/companies/:companyName',
        Component: CompanyDetailPage
      },
      { path: '/echarts', Component: echartsTest },
    ]
  },
  // { path: '/users/:userId', Component: UserDetailPage },
  // { path: '/companies/:companyName', Component: CompanyDetailPage },
  // { path: '/echarts', Component: echartsTest },
  { path: '*', redirect: '/' },
]
