"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"

interface User {
  name: string
  email: string
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  signup: (name: string, email: string, password: string) => Promise<void>
  logout: () => void
  loading: boolean
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Restore session from localStorage
    try {
      const stored = localStorage.getItem("hidaayah_user")
      if (stored) setUser(JSON.parse(stored))
    } catch {}
    setLoading(false)
  }, [])

  const login = async (email: string, _password: string) => {
    // Simulated auth — replace with real API call
    await new Promise(r => setTimeout(r, 900))
    const name = email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, c => c.toUpperCase())
    const u = { name, email }
    setUser(u)
    localStorage.setItem("hidaayah_user", JSON.stringify(u))
  }

  const signup = async (name: string, email: string, _password: string) => {
    await new Promise(r => setTimeout(r, 900))
    const u = { name, email }
    setUser(u)
    localStorage.setItem("hidaayah_user", JSON.stringify(u))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("hidaayah_user")
  }

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}
