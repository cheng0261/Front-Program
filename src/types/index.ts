
export interface DataItem {
    id: string
    avatarUrl?: string
    name?: string
    company?: string
    phone?: string
    status?: string
    channel?: string
    owner?: string
    updateAt?: string
    note?: string
    [key: string]: unknown // 如果还有其他未知属性
}
