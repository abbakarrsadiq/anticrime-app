"use client"

import { useState } from "react"
import { AuthProvider, useAuth } from "@/components/auth/auth-context"
import { RegisterForm } from "@/components/auth/register-form"
import { LoginForm } from "@/components/auth/login-form"
import { CrimeMap } from "@/components/map/crime-map"
import { CrimeReportForm } from "@/components/reporting/crime-report-form"
import { AreaReviewForm } from "@/components/reporting/area-review-form"
import { AnalyticsDashboard } from "@/components/analytics/analytics-dashboard"
import { SafetyRankings } from "@/components/rankings/safety-rankings"
import { AdminDashboard } from "@/components/admin/admin-dashboard"
import { StateSelector } from "@/components/ui/state-selector"
import { MobileMenu } from "@/components/ui/mobile-menu"
import { Button } from "@/components/ui/button"
import { Shield, MapPin, BarChart3, Users, MessageSquare, Settings } from "lucide-react"
import { AuthModal } from "@/components/auth/auth-modal"

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true)
  const [showAuthModal, setShowAuthModal] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-card flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center">
        <div className="space-y-6">
          <div className="text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-4">
              <Shield className="h-8 w-8 text-primary" />
              <h1 className="text-3xl font-heading font-bold">AntiCrime Nigeria</h1>
            </div>
            <p className="text-xl text-muted-foreground mb-6">
              Empowering communities to build a safer Nigeria through technology and collaboration
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-4 bg-card rounded-lg">
              <MapPin className="h-6 w-6 text-primary" />
              <div>
                <h3 className="font-semibold">Interactive Maps</h3>
                <p className="text-sm text-muted-foreground">View real-time crime data</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-card rounded-lg">
              <BarChart3 className="h-6 w-6 text-primary" />
              <div>
                <h3 className="font-semibold">Analytics</h3>
                <p className="text-sm text-muted-foreground">Safety insights & trends</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-card rounded-lg">
              <Users className="h-6 w-6 text-primary" />
              <div>
                <h3 className="font-semibold">Community</h3>
                <p className="text-sm text-muted-foreground">Report & review areas</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-card rounded-lg">
              <Shield className="h-6 w-6 text-primary" />
              <div>
                <h3 className="font-semibold">Safety First</h3>
                <p className="text-sm text-muted-foreground">Make informed decisions</p>
              </div>
            </div>
          </div>

          <div className="lg:hidden text-center">
            <Button size="lg" onClick={() => setShowAuthModal(true)} className="w-full sm:w-auto px-8 py-3 text-lg">
              Get Started
            </Button>
          </div>
        </div>

        <div className="hidden lg:block">
          {isLogin ? (
            <LoginForm onSuccess={() => window.location.reload()} onSwitchToRegister={() => setIsLogin(false)} />
          ) : (
            <RegisterForm onSuccess={() => window.location.reload()} onSwitchToLogin={() => setIsLogin(true)} />
          )}
        </div>
      </div>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={() => window.location.reload()}
      />
    </div>
  )
}

const Dashboard = () => {
  const { user, logout } = useAuth()
  const [activeTab, setActiveTab] = useState("map")
  const [reportType, setReportType] = useState<"crime" | "review">("crime")
  const [userState, setUserState] = useState(user?.state || "Lagos")

  const appTitle = userState === "Nationwide" ? "AntiCrime Nigeria" : `AntiCrime ${userState}`

  const navigation = [
    { id: "map", label: "Crime Map", icon: MapPin },
    { id: "report", label: "Report Crime", icon: Shield },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "community", label: "Community", icon: Users },
    ...(user?.isAdmin ? [{ id: "admin", label: "Admin Panel", icon: Settings }] : []),
  ]

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-heading font-bold hidden sm:block">{appTitle}</h1>
            <h1 className="text-lg font-heading font-bold sm:hidden">
              {userState === "Nationwide" ? "AntiCrime" : userState}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <div className="md:hidden flex items-center gap-2">
              <StateSelector currentState={userState} onStateChange={setUserState} />
              <MobileMenu
                navigation={navigation}
                activeTab={activeTab}
                onTabChange={setActiveTab}
                onLogout={logout}
                userName={user?.firstName || "User"}
                isAdmin={user?.isAdmin}
                adminRole={user?.adminRole}
              />
            </div>

            <div className="hidden md:flex items-center gap-4">
              <StateSelector currentState={userState} onStateChange={setUserState} />
              <span className="text-sm">
                Welcome, {user?.firstName}
                {user?.isAdmin && (
                  <span className="ml-2 px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                    {user.adminRole?.replace("_", " ").toUpperCase() || "ADMIN"}
                  </span>
                )}
              </span>
              <Button variant="outline" onClick={logout}>
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <nav className="border-b bg-card hidden md:block">
        <div className="container mx-auto px-4">
          <div className="flex space-x-8 overflow-x-auto">
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 py-4 px-2 border-b-2 transition-colors whitespace-nowrap ${
                    activeTab === item.id
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              )
            })}
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-8">
        {activeTab === "map" && <CrimeMap currentState={userState} />}
        {activeTab === "report" && (
          <div className="space-y-6">
            <div className="flex items-center justify-center gap-4 mb-8">
              <Button
                variant={reportType === "crime" ? "default" : "outline"}
                onClick={() => setReportType("crime")}
                className="flex items-center gap-2"
              >
                <Shield className="h-4 w-4" />
                Report Crime
              </Button>
              <Button
                variant={reportType === "review" ? "default" : "outline"}
                onClick={() => setReportType("review")}
                className="flex items-center gap-2"
              >
                <MessageSquare className="h-4 w-4" />
                Review Area
              </Button>
            </div>

            {reportType === "crime" ? (
              <CrimeReportForm currentState={userState} />
            ) : (
              <AreaReviewForm currentState={userState} />
            )}
          </div>
        )}
        {activeTab === "analytics" && <AnalyticsDashboard currentState={userState} />}
        {activeTab === "community" && <SafetyRankings currentState={userState} />}
        {activeTab === "admin" && user?.isAdmin && <AdminDashboard />}
      </main>
    </div>
  )
}

const AppContent = () => {
  const { isAuthenticated, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Shield className="h-12 w-12 text-primary mx-auto mb-4 animate-pulse" />
          <p>Loading...</p>
        </div>
      </div>
    )
  }

  return isAuthenticated ? <Dashboard /> : <AuthPage />
}

export default function Home() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}
