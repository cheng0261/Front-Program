// import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import type { MenuProps } from 'antd';
import { Menu } from 'antd';

type MenuItem = Required<MenuProps>['items'][number];

const items: MenuItem[] = [
  { key: '/', label: '线索列表' },
  { key: '/echarts', label: 'echarts测试' },
  { key: '3', label: 'Option 3' },
  {
    key: 'users/',
    label: '用户信息',
    children: [
      { key: '/users/L-1001/', label: '小李' },
      { key: '/users/L-1002/', label: '阿文' },
      { key: '7', label: 'Option 7' },
      { key: '8', label: 'Option 8' },
    ],
  },
];

export default function ShowMenu() {
  const navigate = useNavigate();
  const location = useLocation();
  const path = location.pathname
  const getOpenKeys = () => {
    if (path.startsWith('/users/')) return ['users/']
  }
  return (
    <Menu
      openKeys={getOpenKeys()}
      mode="inline"
      theme="dark"
      items={items}
      onClick={(e) => {
        navigate(e.key)
      }}
    />
  );
};

