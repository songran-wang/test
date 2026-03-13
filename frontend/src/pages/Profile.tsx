import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { updateUser } from '../api/users'
import Card from '../components/Card'
import Input from '../components/Input'
import Button from '../components/Button'

export default function Profile() {
  const { user, refreshUser } = useAuth()
  const [fullName, setFullName] = useState(user?.full_name ?? '')
  const [bio, setBio] = useState(user?.bio ?? '')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return
    setLoading(true)
    setMessage(null)
    try {
      await updateUser(user.id, { full_name: fullName, bio: bio })
      await refreshUser()
      setMessage({ type: 'ok', text: '保存成功' })
    } catch {
      setMessage({ type: 'err', text: '保存失败' })
    } finally {
      setLoading(false)
    }
  }

  if (!user) return null

  return (
    <div>
      <h1 className="page-title">个人资料</h1>
      <Card title="基本信息">
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm mb-6">
          <dt className="text-slate-500">用户名</dt>
          <dd className="text-slate-200">{user.username}</dd>
          <dt className="text-slate-500">邮箱</dt>
          <dd className="text-slate-200">{user.email}</dd>
          <dt className="text-slate-500">角色</dt>
          <dd className="text-slate-200">{user.is_superuser ? '管理员' : '普通用户'}</dd>
        </dl>

        <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
          {message && (
            <p className={message.type === 'ok' ? 'text-green-400' : 'text-red-400'}>{message.text}</p>
          )}
          <Input
            label="昵称"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">简介</label>
            <textarea
              className="input min-h-[80px]"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={3}
            />
          </div>
          <Button type="submit" loading={loading}>保存</Button>
        </form>
      </Card>
    </div>
  )
}
