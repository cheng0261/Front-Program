import { useState, useEffect, useMemo, useCallback } from 'react'
import { useContextValueHook } from '../../app/home-context'

import data from '../../mock/data.json'
import options from '../../mock/options.json'
import handleData from './handleData'
import getRandomAvatar from './getRandomAvatar'
import TableShow from '../TableShow'
import { Select, Button, Flex, Pagination } from 'antd'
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

export const Search = () => {
    const { filters, handleFilters, handleResetFilters, handleDataCount } = useContextValueHook()

    const initialData = useMemo(() =>
        data.map(item => ({
            avatarUrl: getRandomAvatar(item.id),
            ...item
        })), [])

    const [originData, setOriginData] = useState<DataItem[]>(initialData)
    const [currentPage, setCurrentPage] = useState(1)
    const pageSize = 5

    const handleEdit = useCallback((id: string, content: string) => {
        setOriginData(prevData =>
            prevData.map(item =>
                item.id === id ? { ...item, note: content } : item
            )
        )
    }, [])

    const handleDelete = useCallback((item: DataItem) => {
        setOriginData(prevData => {
            const newData = prevData.filter(dataItem => dataItem.id !== item.id)
            const totalPages = Math.ceil(newData.length / pageSize)
            if (currentPage > totalPages && currentPage > 1) {
                setCurrentPage(totalPages)
            }
            return newData
        })
    }, [currentPage, pageSize])

    const filterData = useMemo(() => {
        return handleData(filters, originData)
    }, [filters, originData])

    useEffect(() => {
        handleDataCount(filterData.length)
    }, [filterData.length, handleDataCount])

    const paginatedData = useMemo(() => {
        const start = (currentPage - 1) * pageSize
        const end = start + pageSize
        return filterData.slice(start, end)
    }, [filterData, currentPage, pageSize])

    const optionItems = useMemo(() => options as OptionItem[], [])

    const selectOptions = useMemo(() => {
        return optionItems.map(option => ({
            ...option,
            selectOptions: option.options.map(value => ({ value, label: value }))
        }))
    }, [optionItems])

    return (
        <div>
            <Flex justify='center' gap='large' wrap style={{ margin: '20px 0' }}>
                {selectOptions.map((option) => (
                    <div key={option.field}>
                        {option.label}：
                        <Select
                            defaultValue="全部"
                            style={{ width: 120 }}
                            onChange={value => handleFilters(option.field, value)}
                            options={option.selectOptions}
                            value={filters[option.field]}
                        />
                    </div>
                ))}
                <Button onClick={handleResetFilters}>重置</Button>
            </Flex>
            <TableShow data={paginatedData} handleEdit={handleEdit} handleDelete={handleDelete} />
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
                <Pagination
                    current={currentPage}
                    pageSize={pageSize}
                    total={filterData.length}
                    onChange={(page) => setCurrentPage(page)}
                    showSizeChanger={false}
                    showQuickJumper
                    showTotal={(total) => `共 ${total} 条记录`}
                />
            </div>
        </div>
    )
}
