import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import Card from '../components/Card'

export default function Dashboard() {
  const { user } = useAuth()

  return (
    <div>
      <h1 className="page-title">控制台</h1>
      <p className="text-slate-400 mb-8">
        欢迎，{user?.full_name || user?.username}。以下是常用入口。
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link to="/users" className="card hover:border-primary-500/50 transition-colors">
          <span className="text-3xl font-bold text-primary-400">用户</span>
          <p className="text-slate-500 text-sm mt-1">管理用户列表</p>
        </Link>
        <Link to="/items" className="card hover:border-primary-500/50 transition-colors">
          <span className="text-3xl font-bold text-primary-400">商品</span>
          <p className="text-slate-500 text-sm mt-1">商品列表与维护</p>
        </Link>
        <Link to="/categories" className="card hover:border-primary-500/50 transition-colors">
          <span className="text-3xl font-bold text-primary-400">分类</span>
          <p className="text-slate-500 text-sm mt-1">分类管理</p>
        </Link>
        <Link to="/orders" className="card hover:border-primary-500/50 transition-colors">
          <span className="text-3xl font-bold text-primary-400">订单</span>
          <p className="text-slate-500 text-sm mt-1">我的订单</p>
        </Link>
      </div>

      <Card title="账号信息" className="mt-8">
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <dt className="text-slate-500">用户名</dt>
          <dd className="text-slate-200">{user?.username}</dd>
          <dt className="text-slate-500">邮箱</dt>
          <dd className="text-slate-200">{user?.email}</dd>
          <dt className="text-slate-500">昵称</dt>
          <dd className="text-slate-200">{user?.full_name || '—'}</dd>
          <dt className="text-slate-500">角色</dt>
          <dd className="text-slate-200">{user?.is_superuser ? '管理员' : '普通用户'}</dd>
        </dl>
        <Link to="/profile" className="btn-ghost mt-4 inline-block text-sm">
          编辑个人资料
        </Link>
      </Card>
    </div>
  )
}
