"use client"

import type React from "react"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAuth } from "./auth-context"
import { getAllStates, getLGAsByState } from "@/lib/nigeria-data"
import { useToast } from "@/hooks/use-toast"
import { Eye, EyeOff } from "lucide-react"

interface RegisterFormProps {
  onSuccess?: () => void
  onSwitchToLogin?: () => void
}

export const RegisterForm = ({ onSuccess, onSwitchToLogin }: RegisterFormProps) => {
  const { register } = useAuth()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [errors, setErrors] = useState<{
    firstName?: string
    lastName?: string
    phone?: string
    password?: string
    confirmPassword?: string
    state?: string
    lga?: string
    address?: string
  }>({})
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    password: "",
    confirmPassword: "",
    state: "",
    lga: "",
    address: "",
  })

  const states = useMemo(() => getAllStates(), [])
  const lgas = useMemo(() => getLGAsByState(formData.state), [formData.state])

  const validateField = (name: string, value: string) => {
    const newErrors = { ...errors }

    switch (name) {
      case "firstName":
        if (!value.trim()) {
          newErrors.firstName = "First name is required"
        } else if (value.trim().length < 2) {
          newErrors.firstName = "First name must be at least 2 characters"
        } else {
          delete newErrors.firstName
        }
        break

      case "lastName":
        if (!value.trim()) {
          newErrors.lastName = "Last name is required"
        } else if (value.trim().length < 2) {
          newErrors.lastName = "Last name must be at least 2 characters"
        } else {
          delete newErrors.lastName
        }
        break

      case "phone":
        if (!value) {
          newErrors.phone = "Phone number is required"
        } else if (!/^0\d{10}$/.test(value)) {
          newErrors.phone = "Enter valid 11-digit phone number (e.g., 07066773487)"
        } else {
          delete newErrors.phone
        }
        break

      case "password":
        if (!value) {
          newErrors.password = "Password is required"
        } else if (value.length < 6) {
          newErrors.password = "Password must be at least 6 characters"
        } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(value)) {
          newErrors.password = "Password must contain uppercase, lowercase, and number"
        } else {
          delete newErrors.password
        }

        if (formData.confirmPassword && value !== formData.confirmPassword) {
          newErrors.confirmPassword = "Passwords do not match"
        } else if (formData.confirmPassword && value === formData.confirmPassword) {
          delete newErrors.confirmPassword
        }
        break

      case "confirmPassword":
        if (!value) {
          newErrors.confirmPassword = "Please confirm your password"
        } else if (value !== formData.password) {
          newErrors.confirmPassword = "Passwords do not match"
        } else {
          delete newErrors.confirmPassword
        }
        break

      case "address":
        if (!value.trim()) {
          newErrors.address = "Address is required"
        } else if (value.trim().length < 10) {
          newErrors.address = "Please provide a complete address"
        } else {
          delete newErrors.address
        }
        break
    }

    setErrors(newErrors)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    Object.keys(formData).forEach((key) => {
      validateField(key, formData[key as keyof typeof formData])
    })

    if (Object.keys(errors).length > 0) {
      return
    }

    setLoading(true)

    const success = await register({
      firstName: formData.firstName,
      lastName: formData.lastName,
      phone: formData.phone,
      state: formData.state,
      lga: formData.lga,
      address: formData.address,
      password: formData.password,
    })

    if (success) {
      toast({
        title: "Success",
        description: "Account created successfully!",
      })
      onSuccess?.()
    } else {
      toast({
        title: "Error",
        description: "Phone number already exists",
        variant: "destructive",
      })
    }

    setLoading(false)
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-heading">Join AntiCrime</CardTitle>
        <CardDescription>Create your account to help make Nigeria safer</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input
                id="firstName"
                value={formData.firstName}
                onChange={(e) => {
                  const value = e.target.value
                  setFormData((prev) => ({ ...prev, firstName: value }))
                  validateField("firstName", value)
                }}
                className={errors.firstName ? "border-red-500" : ""}
                required
              />
              {errors.firstName && <p className="text-sm text-red-500">{errors.firstName}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input
                id="lastName"
                value={formData.lastName}
                onChange={(e) => {
                  const value = e.target.value
                  setFormData((prev) => ({ ...prev, lastName: value }))
                  validateField("lastName", value)
                }}
                className={errors.lastName ? "border-red-500" : ""}
                required
              />
              {errors.lastName && <p className="text-sm text-red-500">{errors.lastName}</p>}
            </div>
          </div>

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

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="state">State</Label>
              <Select
                value={formData.state}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, state: value, lga: "" }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select state" />
                </SelectTrigger>
                <SelectContent>
                  {states.map((state) => (
                    <SelectItem key={state} value={state}>
                      {state}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.state && <p className="text-sm text-red-500">{errors.state}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="lga">LGA</Label>
              <Select
                value={formData.lga}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, lga: value }))}
                disabled={!formData.state}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select LGA" />
                </SelectTrigger>
                <SelectContent>
                  {lgas.map((lga) => (
                    <SelectItem key={lga} value={lga}>
                      {lga}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.lga && <p className="text-sm text-red-500">{errors.lga}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">Contact Address</Label>
            <Input
              id="address"
              value={formData.address}
              onChange={(e) => {
                const value = e.target.value
                setFormData((prev) => ({ ...prev, address: value }))
                validateField("address", value)
              }}
              className={errors.address ? "border-red-500" : ""}
              required
            />
            {errors.address && <p className="text-sm text-red-500">{errors.address}</p>}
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

          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <div className="relative">
              <Input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                value={formData.confirmPassword}
                onChange={(e) => {
                  const value = e.target.value
                  setFormData((prev) => ({ ...prev, confirmPassword: value }))
                  validateField("confirmPassword", value)
                }}
                className={`pr-10 ${errors.confirmPassword ? "border-red-500" : ""}`}
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {errors.confirmPassword && <p className="text-sm text-red-500">{errors.confirmPassword}</p>}
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Creating Account..." : "Create Account"}
          </Button>

          <div className="text-center">
            <Button variant="link" onClick={onSwitchToLogin} type="button">
              Already have an account? Sign in
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
