import { createContext, useCallback, useContext, useState } from "react";

/**
 * 过滤条件的接口
 */
interface Filters {
  /**状态 */
  status: string
  /**渠道 */
  channel: string
  /**负责人 */
  owner: string
  /**搜索框关键词 */
  keyword: string
}

const defaultFilters = {
  status: '全部',
  channel: '全部',
  owner: '全部',
  keyword: '',
}

const useCommonValueHook = () => {
  const [filters, setFilters] = useState<Filters>(defaultFilters)

  const [dataCount, setDataCount] = useState<number>(0)

  const handleFilters = useCallback((fieldName: keyof Filters, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [fieldName]: value,
    }))
  }, [])

  const handleResetFilters = useCallback(() => {
      setFilters(defaultFilters)
  }, [])

  const handleDataCount = useCallback((count: number) => {
    setDataCount(count)
  }, [])


  return {
    filters,
    dataCount,
    handleFilters,
    handleResetFilters,
    handleDataCount
  }
}

const context = createContext({} as ReturnType<typeof useCommonValueHook>)

const useContextValueHook = () => useContext(context)

const CommonValueProvider = context.Provider

export {
  useContextValueHook,
  CommonValueProvider,
  useCommonValueHook
}
