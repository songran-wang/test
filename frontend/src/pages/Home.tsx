import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Home() {
  const { user } = useAuth()

  return (
    <div className="py-12">
      <section className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-100 mb-4">
          欢迎使用 Demo 前端
        </h1>
        <p className="text-slate-400 text-lg mb-8">
          与 FastAPI 后端配套的 React 示例项目，包含用户、商品、分类与订单模块。
        </p>
        {user ? (
          <div className="flex gap-4 justify-center">
            <Link to="/dashboard" className="btn-primary">进入控制台</Link>
            <Link to="/items" className="btn-secondary">浏览商品</Link>
          </div>
        ) : (
          <div className="flex gap-4 justify-center">
            <Link to="/login" className="btn-primary">登录</Link>
            <Link to="/register" className="btn-secondary">注册</Link>
            <Link to="/items" className="btn-ghost">浏览商品</Link>
          </div>
        )}
      </section>

      <section className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <h2 className="text-lg font-semibold text-primary-400 mb-2">用户与认证</h2>
          <p className="text-slate-400 text-sm">
            注册、登录、JWT 刷新，个人资料与权限控制。
          </p>
          <Link to={user ? '/profile' : '/login'} className="text-primary-400 text-sm mt-2 inline-block hover:underline">
            前往 →
          </Link>
        </div>
        <div className="card">
          <h2 className="text-lg font-semibold text-primary-400 mb-2">商品与分类</h2>
          <p className="text-slate-400 text-sm">
            商品列表、详情、分类管理，支持分页与筛选。
          </p>
          <Link to="/items" className="text-primary-400 text-sm mt-2 inline-block hover:underline">
            浏览商品 →
          </Link>
        </div>
        <div className="card">
          <h2 className="text-lg font-semibold text-primary-400 mb-2">订单</h2>
          <p className="text-slate-400 text-sm">
            下单、订单列表与详情，需登录后使用。
          </p>
          <Link to={user ? '/orders' : '/login'} className="text-primary-400 text-sm mt-2 inline-block hover:underline">
            我的订单 →
          </Link>
        </div>
      </section>
    </div>
  )
}
