"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, X, Shield, LogOut } from "lucide-react"

interface MobileMenuProps {
  navigation: Array<{ id: string; label: string; icon: any }>
  activeTab: string
  onTabChange: (tab: string) => void
  onLogout: () => void
  userName: string
  isAdmin?: boolean
  adminRole?: string
}

export const MobileMenu = ({
  navigation,
  activeTab,
  onTabChange,
  onLogout,
  userName,
  isAdmin,
  adminRole,
}: MobileMenuProps) => {
  const [isOpen, setIsOpen] = useState(false)

  const handleTabChange = (tab: string) => {
    onTabChange(tab)
    setIsOpen(false)
  }

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="sm" className="md:hidden">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-72">
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Shield className="h-6 w-6 text-primary" />
              <span className="font-heading font-bold">AntiCrime</span>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)}>
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="mb-6 p-3 bg-card rounded-lg">
            <p className="text-sm text-muted-foreground">Welcome,</p>
            <p className="font-semibold">{userName}</p>
            {isAdmin && (
              <span className="inline-block mt-1 px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                {adminRole?.replace("_", " ").toUpperCase() || "ADMIN"}
              </span>
            )}
          </div>

          <nav className="flex-1 space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => handleTabChange(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-colors text-left ${
                    activeTab === item.id
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-accent hover:text-accent-foreground"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  {item.label}
                </button>
              )
            })}
          </nav>

          <div className="border-t pt-4">
            <Button
              variant="ghost"
              onClick={onLogout}
              className="w-full flex items-center gap-3 px-3 py-3 text-left justify-start hover:bg-destructive/10 hover:text-destructive"
            >
              <LogOut className="h-5 w-5" />
              Logout
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
