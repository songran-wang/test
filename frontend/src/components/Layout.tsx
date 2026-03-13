import { Outlet } from 'react-router-dom'
import Nav from './Nav'

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Nav />
      <main className="flex-1 container mx-auto px-4 py-8 max-w-6xl">
        <Outlet />
      </main>
      <footer className="border-t border-slate-700 py-4 text-center text-slate-500 text-sm">
        Demo 前端 · 与后端 API 配套
      </footer>
    </div>
  )
}
