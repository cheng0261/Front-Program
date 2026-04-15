import { useParams, Link } from "react-router-dom"
import userDetails from "../../mock/userDetails.json"
import { Empty, Descriptions } from 'antd';


interface FollowLog {
  at: string
  by: string
  content: string
}
interface UserInfo {
  id: string
  name: string
  company: string
  phone: string
  status: string
  channel: string
  owner: string
  updatedAt: string
  note: string
  email: string
  wechat: string
  region: string
  createdAt: string
  intention: string
  followLogs: FollowLog[]
}
interface UserDetailsMap {
  [userId: string]: UserInfo
}

export default function UserDetailPage() {
  const { userId } = useParams<{ userId: string }>()

  //非法id的提示
  if (!userId) {
    return <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
  }

  const userInfo = (userDetails as UserDetailsMap)[userId]

  // 数据解构：avatarUrl, id, name, company, followLogs, intention, note；detailInfo
  // basicInfo用于展示id, name, company
  // detailInfo用于展示在详情页的基本信息以外的其他信息
  const { id, name, company, followLogs, intention, note, ...detailInfo } = userInfo
  const detailInfoItems = Object.entries(detailInfo).map(([key, value]) => ({
    key: key,
    label: key,
    children: value
  }))

  return (
    <div className="show-info">
      <div className="basic-info">
        <div>
          <h2>{name}</h2>
        </div>
        <div>
          线索编号 {id} ·
          <Link to={`/companies/${company}`}>{company}</Link>
        </div>
      </div>

      <Descriptions layout="vertical" items={detailInfoItems} />

      <div className="intention-note">
        <h3>意向与备注</h3>
        <p><strong>意向：</strong>{intention}</p>
        <p><strong>备注：</strong>{note}</p>
      </div>

      <div className="follow-logs">
        <h3>跟进记录</h3>
        <hr />
        {followLogs.map((log) => {
          const { at, by, content } = log
          return (
            <div key={at}>
              <div>{at} · {by}</div>
              <div>{content}</div>
              <hr />
            </div>
          )
        })}
      </div>
    </div>
  )
}
