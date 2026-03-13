import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { listItems, type ItemResponse } from '../api/items'
import Card from '../components/Card'
import Pagination from '../components/Pagination'
import { useAuth } from '../contexts/AuthContext'

export default function Items() {
  const [items, setItems] = useState<ItemResponse[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [pageSize] = useState(12)
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    listItems({ page, page_size: pageSize })
      .then((res) => {
        if (!cancelled) {
          setItems(res.items)
          setTotal(res.total)
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => { cancelled = true }
  }, [page, pageSize])

  const pages = Math.ceil(total / pageSize) || 1

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="page-title mb-0">商品列表</h1>
        {user && (
          <Link to="/orders" className="btn-primary text-sm">我的订单</Link>
        )}
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500" />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {items.map((item) => (
              <Link
                key={item.id}
                to={`/items/${item.id}`}
                className="card hover:border-primary-500/50 transition-colors block"
              >
                {item.image_url ? (
                  <img
                    src={item.image_url}
                    alt={item.title}
                    className="w-full h-40 object-cover rounded-lg mb-3"
                  />
                ) : (
                  <div className="w-full h-40 bg-slate-700 rounded-lg mb-3 flex items-center justify-center text-slate-500">
                    暂无图片
                  </div>
                )}
                <h3 className="font-semibold text-slate-200 truncate">{item.title}</h3>
                <p className="text-primary-400 font-bold mt-1">¥ {item.price}</p>
                <p className="text-slate-500 text-sm mt-1">库存 {item.stock}</p>
              </Link>
            ))}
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
    </div>
  )
}
