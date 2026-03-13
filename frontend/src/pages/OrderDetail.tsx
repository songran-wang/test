import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getOrder, updateOrder, type OrderResponse } from '../api/orders'
import Card from '../components/Card'
import Button from '../components/Button'
import { useAuth } from '../contexts/AuthContext'

const statusMap: Record<string, string> = {
  pending: '待支付',
  paid: '已支付',
  shipped: '已发货',
  completed: '已完成',
  cancelled: '已取消',
}

export default function OrderDetail() {
  const { id } = useParams<{ id: string }>()
  const [order, setOrder] = useState<OrderResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updating, setUpdating] = useState(false)
  const { user } = useAuth()

  const load = async () => {
    if (!id) return
    try {
      const data = await getOrder(id)
      setOrder(data)
    } catch {
      setError('订单不存在或加载失败')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [id])

  const handleStatusChange = async (newStatus: string) => {
    if (!order) return
    setUpdating(true)
    try {
      const updated = await updateOrder(order.id, { status: newStatus })
      setOrder(updated)
    } finally {
      setUpdating(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500" />
      </div>
    )
  }

  if (error || !order) {
    return (
      <div className="text-center py-12">
        <p className="text-red-400">{error || '未找到订单'}</p>
        <Link to="/orders" className="btn-ghost mt-4 inline-block">返回列表</Link>
      </div>
    )
  }

  const canChangeStatus = user?.is_superuser || order.user_id === user?.id

  return (
    <div>
      <Link to="/orders" className="text-slate-400 hover:text-primary-400 text-sm mb-4 inline-block">
        ← 返回订单列表
      </Link>

      <Card title={`订单 ${order.id.slice(0, 8)}`} className="mb-6">
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <dt className="text-slate-500">状态</dt>
          <dd className="text-slate-200">{statusMap[order.status] ?? order.status}</dd>
          <dt className="text-slate-500">总金额</dt>
          <dd className="text-slate-200 font-semibold">¥ {order.total_amount}</dd>
          <dt className="text-slate-500">创建时间</dt>
          <dd className="text-slate-200">{new Date(order.created_at).toLocaleString('zh-CN')}</dd>
          {order.shipping_address && (
            <>
              <dt className="text-slate-500">收货地址</dt>
              <dd className="text-slate-200">{order.shipping_address}</dd>
            </>
          )}
          {order.note && (
            <>
              <dt className="text-slate-500">备注</dt>
              <dd className="text-slate-200">{order.note}</dd>
            </>
          )}
        </dl>
        {canChangeStatus && (
          <div className="mt-4 flex flex-wrap gap-2">
            {(['pending', 'paid', 'shipped', 'completed', 'cancelled'] as const).map((s) => (
              <Button
                key={s}
                variant={order.status === s ? 'primary' : 'ghost'}
                onClick={() => handleStatusChange(s)}
                loading={updating}
                className="text-sm"
              >
                {statusMap[s]}
              </Button>
            ))}
          </div>
        )}
      </Card>

      <Card title="订单明细">
        <ul className="divide-y divide-slate-700">
          {order.order_items.map((oi) => (
            <li key={oi.id} className="py-3 flex justify-between items-center">
              <span className="text-slate-300">商品 ID: {oi.item_id.slice(0, 8)}</span>
              <span className="text-slate-400">× {oi.quantity}</span>
              <span className="text-slate-200">¥ {oi.subtotal}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}
