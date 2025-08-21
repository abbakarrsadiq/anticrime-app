"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { LoginForm } from "./login-form"
import { RegisterForm } from "./register-form"
import { Shield } from "lucide-react"

interface AuthModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}

export const AuthModal = ({ isOpen, onClose, onSuccess }: AuthModalProps) => {
  const [isLogin, setIsLogin] = useState(true)

  const handleSuccess = () => {
    onSuccess()
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 justify-center">
            <Shield className="h-5 w-5 text-primary" />
            {isLogin ? "Welcome Back" : "Join AntiCrime Nigeria"}
          </DialogTitle>
        </DialogHeader>

        <div className="mt-4">
          {isLogin ? (
            <LoginForm onSuccess={handleSuccess} onSwitchToRegister={() => setIsLogin(false)} />
          ) : (
            <RegisterForm onSuccess={handleSuccess} onSwitchToLogin={() => setIsLogin(true)} />
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
