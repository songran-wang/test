import api from './client'

export interface ItemResponse {
  id: string
  title: string
  slug: string
  description: string | null
  price: string
  stock: number
  image_url: string | null
  category_id: string | null
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface ItemCreatePayload {
  title: string
  slug: string
  description?: string
  price: number
  stock?: number
  image_url?: string
  category_id?: string
  is_active?: boolean
}

export interface ItemUpdatePayload {
  title?: string
  slug?: string
  description?: string
  price?: number
  stock?: number
  image_url?: string
  category_id?: string
  is_active?: boolean
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  page_size: number
  pages: number
}

export async function listItems(params?: {
  page?: number
  page_size?: number
  category_id?: string
  is_active?: boolean
}): Promise<PaginatedResponse<ItemResponse>> {
  const { data } = await api.get<PaginatedResponse<ItemResponse>>('/items', { params })
  return data
}

export async function getItem(id: string): Promise<ItemResponse> {
  const { data } = await api.get<ItemResponse>(`/items/${id}`)
  return data
}

export async function getItemBySlug(slug: string): Promise<ItemResponse> {
  const { data } = await api.get<ItemResponse>(`/items/slug/${slug}`)
  return data
}

export async function createItem(payload: ItemCreatePayload): Promise<ItemResponse> {
  const { data } = await api.post<ItemResponse>('/items', payload)
  return data
}

export async function updateItem(id: string, payload: ItemUpdatePayload): Promise<ItemResponse> {
  const { data } = await api.patch<ItemResponse>(`/items/${id}`, payload)
  return data
}

export async function deleteItem(id: string): Promise<void> {
  await api.delete(`/items/${id}`)
}
