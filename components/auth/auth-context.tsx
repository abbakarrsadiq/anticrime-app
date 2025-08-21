"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { type User, storage } from "@/lib/storage"

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  login: (phone: string, password: string) => Promise<boolean>
  register: (userData: Omit<User, "id" | "createdAt"> & { password: string }) => Promise<boolean>
  logout: () => void
  loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const initAuth = async () => {
      try {
        if (storage.isAuthenticated()) {
          const currentUser = storage.getCurrentUser()
          setUser(currentUser)
        }
      } catch (error) {
        console.error("Auth initialization error:", error)
      } finally {
        setLoading(false)
      }
    }

    initAuth()
  }, [])

  const login = async (phone: string, password: string): Promise<boolean> => {
    try {
      // Get stored password from localStorage (in real app, this would be hashed)
      const storedPassword = localStorage.getItem(`password_${phone}`)

      if (storedPassword !== password) {
        return false
      }

      const user = await storage.getUserByPhone(phone)
      if (!user) return false

      storage.setCurrentUser(user)
      setUser(user)
      return true
    } catch (error) {
      console.error("Login error:", error)
      return false
    }
  }

  const register = async (userData: Omit<User, "id" | "createdAt"> & { password: string }): Promise<boolean> => {
    try {
      // Check if user already exists
      const existingUser = await storage.getUserByPhone(userData.phone)
      if (existingUser) return false

      const newUser: User = {
        ...userData,
        id: crypto.randomUUID(),
        createdAt: new Date(),
      }

      // Store password separately (in real app, this would be hashed)
      localStorage.setItem(`password_${userData.phone}`, userData.password)

      await storage.saveUser(newUser)
      storage.setCurrentUser(newUser)
      setUser(newUser)
      return true
    } catch (error) {
      console.error("Registration error:", error)
      return false
    }
  }

  const logout = () => {
    storage.logout()
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
