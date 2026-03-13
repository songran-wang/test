import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Nav() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className="bg-slate-800/80 border-b border-slate-700 sticky top-0 z-10 backdrop-blur">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex items-center justify-between h-14">
          <Link to="/" className="text-xl font-bold text-primary-400 hover:text-primary-300 transition-colors">
            Demo
          </Link>
          <div className="flex items-center gap-6">
            <Link to="/" className="text-slate-300 hover:text-white transition-colors">首页</Link>
            <Link to="/items" className="text-slate-300 hover:text-white transition-colors">商品</Link>
            {user ? (
              <>
                <Link to="/dashboard" className="text-slate-300 hover:text-white transition-colors">控制台</Link>
                <Link to="/orders" className="text-slate-300 hover:text-white transition-colors">订单</Link>
                <Link to="/users" className="text-slate-300 hover:text-white transition-colors">用户</Link>
                <Link to="/categories" className="text-slate-300 hover:text-white transition-colors">分类</Link>
                <Link to="/profile" className="text-slate-300 hover:text-white transition-colors">个人</Link>
                <span className="text-slate-500 text-sm">{user.username}</span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="btn-ghost text-slate-400 hover:text-white"
                >
                  退出
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-slate-300 hover:text-white transition-colors">登录</Link>
                <Link to="/register" className="btn-primary text-sm">注册</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
