import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import type { UserResponse } from '../api/auth'
import { getMe, login as apiLogin, refreshToken } from '../api/auth'

interface AuthState {
  user: UserResponse | null
  loading: boolean
  error: string | null
}

interface AuthContextValue extends AuthState {
  login: (username: string, password: string) => Promise<void>
  logout: () => void
  refreshUser: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    loading: true,
    error: null,
  })

  const loadUser = useCallback(async () => {
    const token = localStorage.getItem('access_token')
    const refresh = localStorage.getItem('refresh_token')
    if (!token) {
      if (refresh) {
        try {
          const res = await refreshToken(refresh)
          localStorage.setItem('access_token', res.access_token)
          if (res.refresh_token) localStorage.setItem('refresh_token', res.refresh_token)
          const user = await getMe()
          setState({ user, loading: false, error: null })
          return
        } catch {
          localStorage.removeItem('refresh_token')
        }
      }
      setState({ user: null, loading: false, error: null })
      return
    }
    try {
      const user = await getMe()
      setState({ user, loading: false, error: null })
    } catch {
      setState({ user: null, loading: false, error: null })
    }
  }, [])

  useEffect(() => {
    loadUser()
  }, [loadUser])

  useEffect(() => {
    const handleLogout = () => {
      setState({ user: null, loading: false, error: null })
    }
    window.addEventListener('auth:logout', handleLogout)
    return () => window.removeEventListener('auth:logout', handleLogout)
  }, [])

  const login = useCallback(async (username: string, password: string) => {
    setState((s) => ({ ...s, loading: true, error: null }))
    try {
      const res = await apiLogin({ username, password })
      localStorage.setItem('access_token', res.access_token)
      if (res.refresh_token) localStorage.setItem('refresh_token', res.refresh_token)
      const user = await getMe()
      setState({ user, loading: false, error: null })
    } catch (err: unknown) {
      const message = err && typeof err === 'object' && 'response' in err
        ? (err as { response?: { data?: { detail?: string } } }).response?.data?.detail as string | undefined
        : '登录失败'
      setState({ user: null, loading: false, error: message || '登录失败' })
      throw err
    }
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    setState({ user: null, loading: false, error: null })
  }, [])

  const refreshUser = useCallback(async () => {
    const token = localStorage.getItem('access_token')
    if (!token) return
    try {
      const user = await getMe()
      setState((s) => ({ ...s, user }))
    } catch {
      logout()
    }
  }, [logout])

  const value: AuthContextValue = {
    ...state,
    login,
    logout,
    refreshUser,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
