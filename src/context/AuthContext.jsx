import { createContext, useContext } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

const AuthContext = createContext(null)

// Tiny "auth" implementation for demo purposes only — this is a portfolio
// site, not a real backend. It exists to demonstrate a protected route:
// the /dashboard page redirects to /login unless `isAuthenticated` is true.
//
// Demo credentials are intentionally simple and shown on the login page.
const DEMO_USERNAME = 'admin'
const DEMO_PASSWORD = 'portfolio123'

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useLocalStorage(
    'portfolio-auth',
    false
  )

  function login(username, password) {
    if (username === DEMO_USERNAME && password === DEMO_PASSWORD) {
      setIsAuthenticated(true)
      return true
    }
    return false
  }

  function logout() {
    setIsAuthenticated(false)
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider')
  return ctx
}

export const DEMO_CREDENTIALS = { username: DEMO_USERNAME, password: DEMO_PASSWORD }
