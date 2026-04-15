import { Header } from '../../components/Header'
import { Search } from '../../components/Search'
import { CommonValueProvider, useCommonValueHook } from './context'

/**
 * 线索展示页
 */
export default function HomePage() {
  const providerValue = useCommonValueHook()

  return (
    <CommonValueProvider value={providerValue}>
      <Header />
      <Search />
    </CommonValueProvider>
  )
}
