import api from './client'
import type { UserResponse } from './auth'

export interface UserCreatePayload {
  email: string
  username: string
  password: string
  full_name?: string
  bio?: string
  is_active?: boolean
}

export interface UserUpdatePayload {
  email?: string
  username?: string
  full_name?: string
  avatar_url?: string
  bio?: string
  is_active?: boolean
  password?: string
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  page_size: number
  pages: number
}

export async function listUsers(params?: { page?: number; page_size?: number }): Promise<PaginatedResponse<UserResponse>> {
  const { data } = await api.get<PaginatedResponse<UserResponse>>('/users', { params })
  return data
}

export async function getUser(id: string): Promise<UserResponse> {
  const { data } = await api.get<UserResponse>(`/users/${id}`)
  return data
}

export async function createUser(payload: UserCreatePayload): Promise<UserResponse> {
  const { data } = await api.post<UserResponse>('/users', payload)
  return data
}

export async function updateUser(id: string, payload: UserUpdatePayload): Promise<UserResponse> {
  const { data } = await api.patch<UserResponse>(`/users/${id}`, payload)
  return data
}

export async function deleteUser(id: string): Promise<void> {
  await api.delete(`/users/${id}`)
}
