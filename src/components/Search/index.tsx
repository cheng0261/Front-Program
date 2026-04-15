import { useState, useEffect, useMemo } from 'react'
import { useContextValueHook } from '../../pages/home/context'

import data from '../../mock/data.json'
import './Search.css'
import options from '../../mock/options.json'
import handleData from './handleData'
import getRandomAvatar from './getRandomAvatar'
import TableShow from '../TableShow'
import { Select, Button, Flex } from 'antd';
import type { DataItem } from '../../types'



interface Filters {
    status: string
    channel: string
    owner: string
    keyword: string
}

interface OptionItem {
    label: string
    field: keyof Filters
    options: string[]
}

/**
 * 搜索筛选组件（搜索 + 结果展示）
 * @param props - 组件属性
 * @param props.filters - 当前筛选条件
 * @param props.setFilters - 更新筛选条件的函数
 * @param props.setDataCount - 设置数据总数的函数
 * @returns React 组件
 */
export const Search = () => {
    const { filters, handleFilters, handleResetFilters, handleDataCount } = useContextValueHook()

    // 原始数据（添加头像url）
    const initialData = useMemo(() =>
        data.map(item => ({
            avatarUrl: getRandomAvatar(item.id),
            ...item
        })), [])

    const [originData, setOriginData] = useState<DataItem[]>(initialData)

    // 编辑
    const handleEdit = (id: string, content: string) => {
        setOriginData(prevData =>
            prevData.map(item =>
                item.id === id ? { ...item, note: content } : item
            )
        )
    }

    // 删除
    const handleDelete = (item: DataItem) => {
        const newData: DataItem[] = originData.filter(dataItem => dataItem.id !== item.id)
        setOriginData(newData)
    }


    // 过滤数据
    const filterData = handleData(filters, originData)

    // 过滤后的数据数量
    useEffect(() => {
        handleDataCount(filterData.length)
    }, [filterData.length, handleDataCount])

    return (
        <div>
            <Flex justify='center' gap='large' wrap style={{ margin: '20px 0' }}>
                {(options as OptionItem[]).map((option) => (
                    <div key={option.field}>
                        {option.label}：
                        <Select
                            defaultValue="全部"
                            style={{ width: 120 }}
                            onChange={value => handleFilters(option.field, value)}
                            options={option.options.map((value) => ({ value: value, label: value }))}
                            value={filters[option.field]}
                        />
                    </div>

                ))}
                <Button onClick={handleResetFilters}>重置</Button>
            </Flex>
            <TableShow data={filterData} handleEdit={handleEdit} handleDelete={handleDelete} />
        </div>
    )
}
