# 线索管理系统（Next.js + App Router）

基于 **Next.js 15（App Router）**、**React 19**、**TypeScript**、**Ant Design** 与 **ECharts** 的线索列表与详情演示项目。

## 技术栈

- Next.js（`app/` 目录路由）
- React 19 + TypeScript
- Ant Design 6
- ECharts 6

## 目录说明

```
app/                      # App Router 路由
  layout.tsx              # 根布局（全局样式 + 侧栏布局）
  page.tsx                # 首页：线索列表
  echarts/page.tsx        # ECharts 看板
  users/[userId]/         # 用户详情
  companies/[companyName]/  # 企业详情

components/               # 公共组件（侧栏、表格、搜索等）
app/                      # App Router 页面与路由入口
mock/                     # 本地模拟数据
types/                    # 类型定义
```

## 常用命令

```bash
npm install          # 安装依赖
npm run dev          # 本地开发 http://localhost:3000
npm run build        # 生产构建
npm run start        # 生产启动（需先 build）
npm run lint         # ESLint（Next 官方规则）
```

## 路由一览

| 路径 | 说明 |
|------|------|
| `/` | 线索列表（筛选、分页、表格） |
| `/users/L-1001` | 用户详情（示例 ID） |
| `/companies/星河科技` | 企业详情（示例名称） |
| `/echarts` | 线索数据可视化 |

## 说明

- 数据来自 `mock` 下的 JSON，便于本地演示。
- 已移除历史 Vite、React Router、独立聊天后端等相关代码与依赖。
