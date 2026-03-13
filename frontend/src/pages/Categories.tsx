import { useState, useEffect } from 'react'
import {
  listCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  type CategoryResponse,
  type CategoryCreatePayload,
  type CategoryUpdatePayload,
} from '../api/categories'
import Card from '../components/Card'
import Button from '../components/Button'
import Input from '../components/Input'

export default function Categories() {
  const [categories, setCategories] = useState<CategoryResponse[]>([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formOpen, setFormOpen] = useState(false)
  const [formName, setFormName] = useState('')
  const [formSlug, setFormSlug] = useState('')
  const [formDesc, setFormDesc] = useState('')
  const [submitLoading, setSubmitLoading] = useState(false)
  const [error, setError] = useState('')

  const load = async () => {
    setLoading(true)
    try {
      const data = await listCategories()
      setCategories(data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const openCreate = () => {
    setEditingId(null)
    setFormName('')
    setFormSlug('')
    setFormDesc('')
    setFormOpen(true)
    setError('')
  }

  const openEdit = (c: CategoryResponse) => {
    setEditingId(c.id)
    setFormName(c.name)
    setFormSlug(c.slug)
    setFormDesc(c.description || '')
    setFormOpen(true)
    setError('')
  }

  const slugFromName = (name: string) =>
    name
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9-]/g, '')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSubmitLoading(true)
    try {
      if (editingId) {
        await updateCategory(editingId, {
          name: formName,
          slug: formSlug,
          description: formDesc || undefined,
        })
      } else {
        await createCategory({
          name: formName,
          slug: formSlug,
          description: formDesc || undefined,
        })
      }
      setFormOpen(false)
      await load()
    } catch (err: unknown) {
      const data = err && typeof err === 'object' && 'response' in err
        ? (err as { response?: { data?: { detail?: string } } }).response?.data
        : null
      setError(typeof data?.detail === 'string' ? data.detail : '操作失败')
    } finally {
      setSubmitLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!window.confirm('确定删除该分类？')) return
    try {
      await deleteCategory(id)
      await load()
    } catch {
      setError('删除失败')
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="page-title mb-0">分类管理</h1>
        <Button onClick={openCreate}>新建分类</Button>
      </div>

      {formOpen && (
        <Card className="mb-6">
          <h3 className="text-lg font-semibold text-slate-200 mb-4">
            {editingId ? '编辑分类' : '新建分类'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <Input
              label="名称"
              value={formName}
              onChange={(e) => {
                setFormName(e.target.value)
                if (!editingId) setFormSlug(slugFromName(e.target.value))
              }}
              required
            />
            <Input
              label="Slug"
              value={formSlug}
              onChange={(e) => setFormSlug(e.target.value)}
              required
            />
            <Input
              label="描述（选填）"
              value={formDesc}
              onChange={(e) => setFormDesc(e.target.value)}
            />
            <div className="flex gap-2">
              <Button type="submit" loading={submitLoading}>保存</Button>
              <Button type="button" variant="ghost" onClick={() => setFormOpen(false)}>
                取消
              </Button>
            </div>
          </form>
        </Card>
      )}

      <Card>
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-primary-500" />
          </div>
        ) : (
          <ul className="divide-y divide-slate-700">
            {categories.map((c) => (
              <li key={c.id} className="py-3 flex items-center justify-between">
                <div>
                  <span className="font-medium text-slate-200">{c.name}</span>
                  <span className="text-slate-500 text-sm ml-2">/{c.slug}</span>
                  {c.description && (
                    <p className="text-slate-500 text-sm mt-0.5">{c.description}</p>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" onClick={() => openEdit(c)} className="text-sm">
                    编辑
                  </Button>
                  <Button variant="danger" onClick={() => handleDelete(c.id)} className="text-sm">
                    删除
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  )
}
