import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-6xl font-bold text-slate-600">404</h1>
      <p className="text-slate-400 mt-2">页面不存在</p>
      <Link to="/" className="btn-primary mt-6">
        返回首页
      </Link>
    </div>
  )
}
