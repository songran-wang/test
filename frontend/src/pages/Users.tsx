import { useState, useEffect } from 'react'
import { listUsers, deleteUser, type UserResponse } from '../api/users'
import Card from '../components/Card'
import Button from '../components/Button'
import Pagination from '../components/Pagination'
import { useAuth } from '../contexts/AuthContext'

export default function Users() {
  const [users, setUsers] = useState<UserResponse[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [pageSize] = useState(10)
  const [loading, setLoading] = useState(true)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const { user: currentUser } = useAuth()

  const load = async () => {
    setLoading(true)
    try {
      const res = await listUsers({ page, page_size: pageSize })
      setUsers(res.items)
      setTotal(res.total)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [page])

  const handleDelete = async (id: string) => {
    if (!window.confirm('确定要删除该用户吗？')) return
    setDeletingId(id)
    try {
      await deleteUser(id)
      await load()
    } finally {
      setDeletingId(null)
    }
  }

  const pages = Math.ceil(total / pageSize) || 1

  return (
    <div>
      <h1 className="page-title">用户列表</h1>
      <Card>
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-primary-500" />
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-slate-600">
                    <th className="pb-3 text-slate-400 font-medium">用户名</th>
                    <th className="pb-3 text-slate-400 font-medium">邮箱</th>
                    <th className="pb-3 text-slate-400 font-medium">昵称</th>
                    <th className="pb-3 text-slate-400 font-medium">状态</th>
                    <th className="pb-3 text-slate-400 font-medium">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id} className="border-b border-slate-700/50">
                      <td className="py-3 text-slate-200">{u.username}</td>
                      <td className="py-3 text-slate-300">{u.email}</td>
                      <td className="py-3 text-slate-300">{u.full_name || '—'}</td>
                      <td className="py-3">
                        <span className={u.is_active ? 'text-green-400' : 'text-red-400'}>
                          {u.is_active ? '正常' : '禁用'}
                        </span>
                      </td>
                      <td className="py-3">
                        {currentUser?.id !== u.id && (currentUser?.is_superuser || currentUser?.id === u.id) && (
                          <Button
                            variant="danger"
                            onClick={() => handleDelete(u.id)}
                            loading={deletingId === u.id}
                            className="text-sm"
                          >
                            删除
                          </Button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Pagination
              page={page}
              pages={pages}
              total={total}
              pageSize={pageSize}
              onPageChange={setPage}
            />
          </>
        )}
      </Card>
    </div>
  )
}
