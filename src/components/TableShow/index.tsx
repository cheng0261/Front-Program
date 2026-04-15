// import React, { useState } from 'react';
import { Flex, Space, Table, Tag } from 'antd';
import { useNavigate } from 'react-router-dom';
import ViewModal from './ViewModal';
import EditModal from './EditModal';
import DeleteModal from './DeleteModal'
import type { DataItem } from '../../types';
import type { TableProps } from 'antd';

interface TableShowProps {
  data: DataItem[]
  handleEdit: (id: string, content: string) => void
  handleDelete: (item: DataItem) => void
}

export default function TableShow({ data, handleEdit, handleDelete }: TableShowProps) {
  const navigate = useNavigate();
  const columns: TableProps<DataItem>['columns'] = [
    {
      title: '用户',
      key: 'user',
      align: 'center',
      onCell: (record: DataItem) => {
        return {
          onClick: () => navigate('/users/' + record.id),
          style: { cursor: 'pointer' } // 添加手型光标提示可点击
        }
      },
      render: (_: string, record: DataItem) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '10%' }}>
          <img
            src={record.avatarUrl}
            alt="Avatar"
            style={{ width: 40, height: 40, borderRadius: '50%' }}
          />
          <span>{record.name}</span>
        </div>
      ),
    },
    {
      title: '公司',
      dataIndex: 'company',
      key: 'company',
      align: 'center',
      render: (text: string, record: DataItem) => (
        <a onClick={() => navigate('/companies/' + record.company)}>
          {text}
        </a>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      align: 'center',
      render: (status: string) => {
        let color = 'skyblue';
        if (status === '新线索') {
          color = 'volcano';
        } else if (status === '跟进中') {
          color = 'blue';
        } else if (status === '已成交') {
          color = 'green';
        } else if (status === '已关闭') {
          color = 'default';
        }
        return (
          <Flex gap="small" align="center" wrap>
            <Tag color={color} key={status}>
              {status}
            </Tag>
          </Flex>
        )
      }
    },
    {
      title: '手机',
      dataIndex: 'phone',
      key: 'phone',
      align: 'center' as const,
    },
    {
      title: '渠道',
      dataIndex: 'channel',
      key: 'channel',
      align: 'center',
    },
    {
      title: '负责人',
      dataIndex: 'owner',
      key: 'owner',
      align: 'center',
    },
    {
      title: '更新时间',
      dataIndex: 'updatedAt',
      key: 'updatedAt',
      align: 'center',
    },
    {
      title: '备注',
      dataIndex: 'note',
      key: 'note',
      align: 'center',
    },
    {
      title: '操作',
      key: 'action',
      align: 'center',
      render: (_: string, record: DataItem) => (
        <Space size="middle">
          <ViewModal item={record} type='link'>查看</ViewModal>
          <EditModal item={record} type='link' handleEdit={handleEdit}>编辑</EditModal>
          <DeleteModal item={record} type='link' handleDelete={handleDelete}>删除</DeleteModal>
        </Space>
      ),
    },
  ];
  return <Table columns={columns} dataSource={data} rowKey="id" pagination={false} />
}
