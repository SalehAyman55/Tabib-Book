import { createContext, useEffect, useState } from "react"
import { jwtDecode } from "jwt-decode"

export const AuthContext = createContext()

const isTokenExpired = (decoded) => {
  if (!decoded?.exp) return false
  return decoded.exp * 1000 <= Date.now()
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem("token")

    if (!token) {
      setLoading(false)
      return
    }

    try {
      const decoded = jwtDecode(token)
      if (isTokenExpired(decoded)) {
        localStorage.removeItem("token")
        setUser(null)
      } else {
        setUser(decoded)
      }
    } catch {
      localStorage.removeItem("token")
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [])

  const login = (token) => {
    try {
      const decoded = jwtDecode(token)

      if (isTokenExpired(decoded)) {
        localStorage.removeItem("token")
        setUser(null)
        return
      }

      localStorage.setItem("token", token)
      setUser(decoded)
    } catch {
      localStorage.removeItem("token")
      setUser(null)
    }
  }

  const logout = () => {
    localStorage.removeItem("token")
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}