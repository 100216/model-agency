"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

type User = {
  email: string
  role: "docent" | "model"
  naam: string
  modelId?: string
}

type AuthContextType = {
  user: User | null
  login: (email: string, password: string, models?: any[]) => boolean
  logout: () => void
  isAdmin: boolean
  isModel: boolean
}

const AuthContext = createContext<AuthContextType | null>(null)

const ADMIN_CREDENTIALS = {
  email: "docent@glr.nl",
  password: "fotografie2024",
  naam: "Docent Fotografie",
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const stored = localStorage.getItem("glr-user")
    if (stored) {
      setUser(JSON.parse(stored))
    }
  }, [])

  const login = (email: string, password: string, models?: any[]): boolean => {
    // Check admin credentials first
    if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
      const adminUser: User = {
        email: ADMIN_CREDENTIALS.email,
        role: "docent",
        naam: ADMIN_CREDENTIALS.naam,
      }
      setUser(adminUser)
      localStorage.setItem("glr-user", JSON.stringify(adminUser))
      return true
    }

    // Check model credentials if models array is provided
    if (models) {
      const model = models.find((m) => m.email === email && m.password === password && m.approved)
      if (model) {
        const modelUser: User = {
          email: model.email,
          role: "model",
          naam: model.naam,
          modelId: model.id,
        }
        setUser(modelUser)
        localStorage.setItem("glr-user", JSON.stringify(modelUser))
        return true
      }
    }

    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("glr-user")
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAdmin: user?.role === "docent",
        isModel: user?.role === "model",
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
