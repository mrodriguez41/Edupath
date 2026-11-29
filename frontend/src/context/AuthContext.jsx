import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import api from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const loadUser = useCallback(async () => {
    const token = api.getToken()
    if (!token) {
      setLoading(false)
      return
    }

    try {
      const userData = await api.getMe()
      setUser(userData)
    } catch (error) {
      if (error.status === 401) {
        api.logout()
      }
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadUser()
  }, [loadUser])

  const login = async (email, password) => {
    const response = await api.login({ email, password })
    setUser(response.user)
    return response
  }

  const register = async (fullName, email, password) => {
    const response = await api.register({ full_name: fullName, email, password })
    setUser(response.user)
    return response
  }

  const logout = () => {
    api.logout()
    setUser(null)
  }

  const isAdmin = user?.role === 'admin'
  const isMod = user?.role === 'moderator' || user?.role === 'admin'

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    isAdmin,
    isMod,
    refreshUser: loadUser,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}