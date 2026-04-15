// import React, { useState } from 'react';
import { Button, Popconfirm } from 'antd';
import type { ButtonProps } from 'antd';
import type { DataItem } from '../../types';

interface DeleteModalProps {
  item: DataItem
  type: ButtonProps['type']
  handleDelete: (item: DataItem) => void
  children: string
}

// 删除 弹窗组件
export default function DeleteModal({ item, type, handleDelete, children }: DeleteModalProps) {
  return (
    <Popconfirm
      title="确认删除"
      description="确定要删除吗？"
      okText="确定"
      cancelText="返回"
      onConfirm={() => handleDelete(item)}
    >
      <Button type={type} danger>
        {children}
      </Button>
    </Popconfirm>
  )
}
