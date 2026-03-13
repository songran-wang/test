/**
 * 前端通用类型
 */

export interface Paginated<T> {
  items: T[]
  total: number
  page: number
  page_size: number
  pages: number
}

export type ApiError = {
  detail?: string | Array<{ msg: string; loc: string[] }>
  message?: string
}
