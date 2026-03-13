import api from './client'

export interface OrderItemResponse {
  id: string
  order_id: string
  item_id: string
  quantity: number
  unit_price: string
  subtotal: string
  created_at: string
}

export interface OrderResponse {
  id: string
  user_id: string
  status: string
  total_amount: string
  shipping_address: string | null
  note: string | null
  order_items: OrderItemResponse[]
  created_at: string
  updated_at: string
}

export interface OrderItemCreate {
  item_id: string
  quantity: number
  unit_price: number
}

export interface OrderCreatePayload {
  items: OrderItemCreate[]
  shipping_address?: string
  note?: string
}

export interface OrderUpdatePayload {
  status?: string
  shipping_address?: string
  note?: string
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  page_size: number
  pages: number
}

export async function listMyOrders(params?: {
  page?: number
  page_size?: number
  status?: string
}): Promise<PaginatedResponse<OrderResponse>> {
  const { data } = await api.get<PaginatedResponse<OrderResponse>>('/orders', { params })
  return data
}

export async function listAllOrders(params?: {
  page?: number
  page_size?: number
  user_id?: string
  status?: string
}): Promise<PaginatedResponse<OrderResponse>> {
  const { data } = await api.get<PaginatedResponse<OrderResponse>>('/orders/admin', { params })
  return data
}

export async function getOrder(id: string): Promise<OrderResponse> {
  const { data } = await api.get<OrderResponse>(`/orders/${id}`)
  return data
}

export async function createOrder(payload: OrderCreatePayload): Promise<OrderResponse> {
  const { data } = await api.post<OrderResponse>('/orders', payload)
  return data
}

export async function updateOrder(id: string, payload: OrderUpdatePayload): Promise<OrderResponse> {
  const { data } = await api.patch<OrderResponse>(`/orders/${id}`, payload)
  return data
}
