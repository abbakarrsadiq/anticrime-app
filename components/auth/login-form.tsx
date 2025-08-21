"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "./auth-context"
import { useToast } from "@/hooks/use-toast"
import { Eye, EyeOff } from "lucide-react"

interface LoginFormProps {
  onSuccess?: () => void
  onSwitchToRegister?: () => void
}

export const LoginForm = ({ onSuccess, onSwitchToRegister }: LoginFormProps) => {
  const { login } = useAuth()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<{ phone?: string; password?: string }>({})
  const [formData, setFormData] = useState({
    phone: "",
    password: "",
  })

  const validateField = (name: string, value: string) => {
    const newErrors = { ...errors }

    if (name === "phone") {
      if (!value) {
        newErrors.phone = "Phone number is required"
      } else if (!/^0\d{10}$/.test(value)) {
        newErrors.phone = "Enter valid 11-digit phone number (e.g., 07066773487)"
      } else {
        delete newErrors.phone
      }
    }

    if (name === "password") {
      if (!value) {
        newErrors.password = "Password is required"
      } else if (value.length < 6) {
        newErrors.password = "Password must be at least 6 characters"
      } else {
        delete newErrors.password
      }
    }

    setErrors(newErrors)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validate all fields before submission
    validateField("phone", formData.phone)
    validateField("password", formData.password)

    if (Object.keys(errors).length > 0) {
      return
    }

    setLoading(true)

    const success = await login(formData.phone, formData.password)

    if (success) {
      toast({
        title: "Success",
        description: "Welcome back!",
      })
      onSuccess?.()
    } else {
      toast({
        title: "Error",
        description: "Invalid phone number or password",
        variant: "destructive",
      })
    }

    setLoading(false)
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-heading">Welcome Back</CardTitle>
        <CardDescription>Sign in to your AntiCrime account</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="07066773487"
              value={formData.phone}
              onChange={(e) => {
                const value = e.target.value
                setFormData((prev) => ({ ...prev, phone: value }))
                validateField("phone", value)
              }}
              className={errors.phone ? "border-red-500" : ""}
              required
            />
            {errors.phone && <p className="text-sm text-red-500">{errors.phone}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={(e) => {
                  const value = e.target.value
                  setFormData((prev) => ({ ...prev, password: value }))
                  validateField("password", value)
                }}
                className={`pr-10 ${errors.password ? "border-red-500" : ""}`}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {errors.password && <p className="text-sm text-red-500">{errors.password}</p>}
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Signing In..." : "Sign In"}
          </Button>

          <div className="text-center">
            <Button variant="link" onClick={onSwitchToRegister} type="button">
              {"Don't have an account? Register"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
