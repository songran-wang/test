import api from './client'

export interface CategoryResponse {
  id: string
  name: string
  slug: string
  description: string | null
  parent_id: string | null
  created_at: string
  updated_at: string
}

export interface CategoryCreatePayload {
  name: string
  slug: string
  description?: string
  parent_id?: string
}

export interface CategoryUpdatePayload {
  name?: string
  slug?: string
  description?: string
  parent_id?: string
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  page_size: number
  pages: number
}

export async function listCategories(parentId?: string): Promise<CategoryResponse[]> {
  const { data } = await api.get<CategoryResponse[]>('/categories', { params: parentId ? { parent_id: parentId } : {} })
  return data
}

export async function listCategoriesPaginated(params?: {
  page?: number
  page_size?: number
  parent_id?: string
}): Promise<PaginatedResponse<CategoryResponse>> {
  const { data } = await api.get<PaginatedResponse<CategoryResponse>>('/categories/paginated', { params })
  return data
}

export async function getCategory(id: string): Promise<CategoryResponse> {
  const { data } = await api.get<CategoryResponse>(`/categories/${id}`)
  return data
}

export async function createCategory(payload: CategoryCreatePayload): Promise<CategoryResponse> {
  const { data } = await api.post<CategoryResponse>('/categories', payload)
  return data
}

export async function updateCategory(id: string, payload: CategoryUpdatePayload): Promise<CategoryResponse> {
  const { data } = await api.patch<CategoryResponse>(`/categories/${id}`, payload)
  return data
}

export async function deleteCategory(id: string): Promise<void> {
  await api.delete(`/categories/${id}`)
}
