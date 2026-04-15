import { useParams } from "react-router-dom"
import companyDetails from "../../mock/companyDetails.json"
import { Empty, Descriptions } from 'antd';

interface CompanyInfo {
  name: string
  legalName: string
  industry: string
  scale: string
  address: string
  website: string
  description: string
  relatedLeadIds: string[]
}
interface CompanyDetailsMap {
  [companyName: string]: CompanyInfo
}

export default function CompanyDetailPage() {
  const { companyName } = useParams<{ companyName: string }>()

  // 企业名不存在的提示S
  if (!companyName) {
    return <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
  }

  const companyInfo = (companyDetails as CompanyDetailsMap)[companyName]
  // 数据解构
  const { name, legalName, description, relatedLeadIds, ...detailInfo } = companyInfo
  const detailInfoItems = Object.entries(detailInfo).map(([key, value]) => ({
    key: key,
    label: key,
    children: key === 'website' ? <a href='/'>{value}</a> : value
  }))

  return (
    <div className="show-info">
      <div className="basic-info">
        <div><h2>{name}</h2></div>
        <div>{legalName}</div>
      </div>

      <Descriptions layout="vertical" items={detailInfoItems} />

      <div className="company-description">
        <h3>企业简介</h3>
        <p>{description}</p>
      </div>

      <div className="related-leads">
        <h3>关联线索</h3>
        <p>{relatedLeadIds}</p>
      </div>
    </div>
  )
}
