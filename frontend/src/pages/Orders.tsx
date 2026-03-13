import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { listMyOrders, listAllOrders, type OrderResponse } from '../api/orders'
import Card from '../components/Card'
import Pagination from '../components/Pagination'
import { useAuth } from '../contexts/AuthContext'

const statusMap: Record<string, string> = {
  pending: '待支付',
  paid: '已支付',
  shipped: '已发货',
  completed: '已完成',
  cancelled: '已取消',
}

export default function Orders() {
  const [orders, setOrders] = useState<OrderResponse[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [pageSize] = useState(10)
  const [statusFilter, setStatusFilter] = useState<string>('')
  const [loading, setLoading] = useState(true)
  const [useAdmin, setUseAdmin] = useState(false)
  const { user } = useAuth()

  const load = async () => {
    setLoading(true)
    try {
      const params = { page, page_size: pageSize, ...(statusFilter ? { status: statusFilter } : {}) }
      const res = user?.is_superuser && useAdmin
        ? await listAllOrders(params)
        : await listMyOrders(params)
      setOrders(res.items)
      setTotal(res.total)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [page, statusFilter, useAdmin])

  const pages = Math.ceil(total / pageSize) || 1

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h1 className="page-title mb-0">订单列表</h1>
        {user?.is_superuser && (
          <label className="flex items-center gap-2 text-slate-400">
            <input
              type="checkbox"
              checked={useAdmin}
              onChange={(e) => setUseAdmin(e.target.checked)}
              className="rounded bg-slate-700 border-slate-600"
            />
            管理员视图（全部订单）
          </label>
        )}
      </div>

      <div className="flex gap-2 mb-4">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="input w-auto"
        >
          <option value="">全部状态</option>
          {Object.entries(statusMap).map(([k, v]) => (
            <option key={k} value={k}>{v}</option>
          ))}
        </select>
      </div>

      <Card>
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-primary-500" />
          </div>
        ) : orders.length === 0 ? (
          <p className="text-slate-500 text-center py-12">暂无订单</p>
        ) : (
          <>
            <ul className="divide-y divide-slate-700">
              {orders.map((order) => (
                <li key={order.id} className="py-4">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div>
                      <Link
                        to={`/orders/${order.id}`}
                        className="font-medium text-primary-400 hover:underline"
                      >
                        订单 #{order.id.slice(0, 8)}
                      </Link>
                      <span className="text-slate-500 text-sm ml-2">
                        {new Date(order.created_at).toLocaleString('zh-CN')}
                      </span>
                    </div>
                    <span className="text-slate-300">
                      {statusMap[order.status] ?? order.status}
                    </span>
                    <span className="font-semibold text-slate-200">
                      ¥ {order.total_amount}
                    </span>
                  </div>
                  <p className="text-slate-500 text-sm mt-1">
                    {order.order_items.length} 件商品
                  </p>
                </li>
              ))}
            </ul>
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
