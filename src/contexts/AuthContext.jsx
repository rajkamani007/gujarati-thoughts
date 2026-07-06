import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { adminAuthService } from '../services/adminAuthService'
import { clearAuth, getStoredUser, getToken, setAuth } from '../utils/auth'
import { extractData, extractError } from '../utils/adminHelpers'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getStoredUser)
  const [loading, setLoading] = useState(true)

  const bootstrap = useCallback(async () => {
    const token = getToken()
    if (!token) {
      setLoading(false)
      return
    }

    try {
      const response = await adminAuthService.me()
      const profile = extractData(response)
      setUser(profile)
      setAuth(token, profile)
    } catch {
      clearAuth()
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    bootstrap()
  }, [bootstrap])

  const login = async (email, password) => {
    const response = await adminAuthService.login({ email, password })
    const payload = extractData(response)
    setAuth(payload.token, payload.user)
    setUser(payload.user)
    return payload
  }

  const logout = async () => {
    try {
      await adminAuthService.logout()
    } catch {
      // ignore logout API errors
    } finally {
      clearAuth()
      setUser(null)
    }
  }

  const updateUser = (nextUser) => {
    setUser(nextUser)
    const token = getToken()
    if (token) {
      setAuth(token, nextUser)
    }
  }

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: Boolean(user && getToken()),
      login,
      logout,
      updateUser,
      refreshProfile: bootstrap,
    }),
    [user, loading, bootstrap],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

export { extractError }
