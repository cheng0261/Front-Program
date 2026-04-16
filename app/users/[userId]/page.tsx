import UserDetailClient from './user-detail-client'

interface UserPageProps {
  params: Promise<{ userId: string }>
}

export default async function UserPage({ params }: UserPageProps) {
  const { userId } = await params
  return <UserDetailClient userId={userId} />
}
