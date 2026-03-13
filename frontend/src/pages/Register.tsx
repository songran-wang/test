import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Input from '../components/Input'
import Button from '../components/Button'
import Card from '../components/Card'
import { createUser } from '../api/users'

export default function Register() {
  const [email, setEmail] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await createUser({
        email,
        username,
        password,
        full_name: fullName || undefined,
      })
      setSuccess(true)
      setTimeout(() => navigate('/login'), 2000)
    } catch (err: unknown) {
      const data = err && typeof err === 'object' && 'response' in err
        ? (err as { response?: { data?: { detail?: string } } }).response?.data
        : null
      setError(typeof data?.detail === 'string' ? data.detail : '注册失败，请重试')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="max-w-md mx-auto py-12">
        <Card>
          <p className="text-green-400 text-center">注册成功，即将跳转到登录页…</p>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-md mx-auto py-12">
      <Card title="注册">
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 rounded-lg bg-red-500/20 text-red-400 text-sm">
              {error}
            </div>
          )}
          <Input
            label="邮箱"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />
          <Input
            label="用户名"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            minLength={2}
            autoComplete="username"
          />
          <Input
            label="昵称（选填）"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
          <Input
            label="密码"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={8}
            autoComplete="new-password"
          />
          <div className="flex items-center justify-between pt-2">
            <Button type="submit" loading={loading}>
              注册
            </Button>
            <Link to="/login" className="text-slate-400 hover:text-primary-400 text-sm">
              已有账号？去登录
            </Link>
          </div>
        </form>
      </Card>
    </div>
  )
}
