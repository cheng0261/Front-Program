import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import AppLayout from '../components/layout'
import { Providers } from './providers'
import '../index.css'

export const metadata: Metadata = {
  title: '线索管理系统',
  description: '基于 Next.js 的线索管理项目',
  icons: {
    icon: '/icons.svg'
  }
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        <Providers>
          <AppLayout>{children}</AppLayout>
        </Providers>
      </body>
    </html>
  )
}
