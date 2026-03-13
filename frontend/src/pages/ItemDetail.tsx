import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getItem, type ItemResponse } from '../api/items'
import Card from '../components/Card'
import Button from '../components/Button'
import { useAuth } from '../contexts/AuthContext'

export default function ItemDetail() {
  const { id } = useParams<{ id: string }>()
  const [item, setItem] = useState<ItemResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { user } = useAuth()

  useEffect(() => {
    if (!id) return
    getItem(id)
      .then(setItem)
      .catch(() => setError('商品不存在或加载失败'))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500" />
      </div>
    )
  }

  if (error || !item) {
    return (
      <div className="text-center py-12">
        <p className="text-red-400">{error || '未找到商品'}</p>
        <Link to="/items" className="btn-ghost mt-4 inline-block">返回列表</Link>
      </div>
    )
  }

  return (
    <div>
      <Link to="/items" className="text-slate-400 hover:text-primary-400 text-sm mb-4 inline-block">
        ← 返回商品列表
      </Link>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          {item.image_url ? (
            <img
              src={item.image_url}
              alt={item.title}
              className="w-full rounded-xl border border-slate-700"
            />
          ) : (
            <div className="w-full aspect-square bg-slate-700 rounded-xl flex items-center justify-center text-slate-500">
              暂无图片
            </div>
          )}
        </div>
        <div>
          <Card>
            <h1 className="text-2xl font-bold text-slate-100 mb-2">{item.title}</h1>
            <p className="text-3xl font-bold text-primary-400 mb-4">¥ {item.price}</p>
            <p className="text-slate-400 text-sm mb-2">库存：{item.stock}</p>
            {item.description && (
              <p className="text-slate-300 whitespace-pre-wrap">{item.description}</p>
            )}
            {user && (
              <Link to="/orders" className="btn-primary mt-6 inline-block">
                去下单
              </Link>
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}
