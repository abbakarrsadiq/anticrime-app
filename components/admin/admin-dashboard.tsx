"use client"

import { useState, useEffect, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/components/auth/auth-context"
import { type CrimeReport, type User, adminStorage, storage } from "@/lib/storage"
import { AlertTriangle, CheckCircle, Clock, Users, MapPin, Phone, Calendar, FileText } from "lucide-react"

export const AdminDashboard = () => {
  const { user } = useAuth()
  const [pendingReports, setPendingReports] = useState<CrimeReport[]>([])
  const [allReports, setAllReports] = useState<CrimeReport[]>([])
  const [users, setUsers] = useState<User[]>([])
  const [selectedReport, setSelectedReport] = useState<CrimeReport | null>(null)
  const [adminNotes, setAdminNotes] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadAdminData = async () => {
      try {
        const [pending, all, userList] = await Promise.all([
          adminStorage.getPendingReports(),
          storage.getCrimeReports(),
          storage.getUsers(),
        ])

        setPendingReports(pending)
        setAllReports(all)
        setUsers(userList)
      } catch (error) {
        console.error("Failed to load admin data:", error)
      } finally {
        setLoading(false)
      }
    }

    loadAdminData()
  }, [])

  const stats = useMemo(
    () => ({
      pending: pendingReports.length,
      investigating: allReports.filter((r) => r.status === "investigating").length,
      resolved: allReports.filter((r) => r.status === "resolved").length,
      totalUsers: users.length,
    }),
    [pendingReports, allReports, users],
  )

  const handleStatusUpdate = async (reportId: string, status: CrimeReport["status"]) => {
    try {
      await adminStorage.updateReportStatus(reportId, status, adminNotes)

      // Refresh data
      const [pending, all] = await Promise.all([adminStorage.getPendingReports(), storage.getCrimeReports()])

      setPendingReports(pending)
      setAllReports(all)
      setSelectedReport(null)
      setAdminNotes("")
    } catch (error) {
      console.error("Failed to update report status:", error)
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-red-100 text-red-800 border-red-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "low":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "investigating":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "resolved":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  if (loading) {
    return <div className="flex items-center justify-center h-64">Loading admin dashboard...</div>
  }

  return (
    <div className="space-y-6">
      {/* Admin Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600">
            {user?.adminRole === "district_head"
              ? "District Head"
              : user?.adminRole === "police"
                ? "Police Department"
                : user?.adminRole === "security_agency"
                  ? "Security Agency"
                  : "Administrator"}
            {user?.jurisdiction && ` - ${user.jurisdiction}`}
          </p>
        </div>
        <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
          {user?.department || "Law Enforcement"}
        </Badge>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Reports</CardTitle>
            <Clock className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{stats.pending}</div>
            <p className="text-xs text-gray-600">Awaiting review</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Investigating</CardTitle>
            <AlertTriangle className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.investigating}</div>
            <p className="text-xs text-gray-600">Under investigation</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Resolved</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.resolved}</div>
            <p className="text-xs text-gray-600">Cases closed</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-gray-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{stats.totalUsers}</div>
            <p className="text-xs text-gray-600">Registered citizens</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="pending" className="space-y-4">
        <TabsList>
          <TabsTrigger value="pending">Pending Reports ({stats.pending})</TabsTrigger>
          <TabsTrigger value="all">All Reports</TabsTrigger>
          <TabsTrigger value="users">User Management</TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Pending Crime Reports</CardTitle>
              <CardDescription>Reports awaiting administrative review and action</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingReports.length === 0 ? (
                  <p className="text-center text-gray-500 py-8">No pending reports</p>
                ) : (
                  pendingReports.map((report) => (
                    <div key={report.id} className="border rounded-lg p-4 space-y-3">
                      <div className="flex items-start justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Badge className={getSeverityColor(report.severity)}>{report.severity.toUpperCase()}</Badge>
                            <Badge className={getStatusColor(report.status)}>{report.status.toUpperCase()}</Badge>
                          </div>
                          <h3 className="font-semibold text-lg">{report.crimeType}</h3>
                          <p className="text-gray-600">{report.description}</p>
                        </div>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm" onClick={() => setSelectedReport(report)}>
                              Review
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle>Crime Report Details</DialogTitle>
                              <DialogDescription>Review and update the status of this crime report</DialogDescription>
                            </DialogHeader>

                            {selectedReport && (
                              <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div className="space-y-2">
                                    <Label className="text-sm font-medium flex items-center gap-2">
                                      <MapPin className="h-4 w-4" />
                                      Location
                                    </Label>
                                    <p className="text-sm text-gray-600">
                                      {selectedReport.location}, {selectedReport.lga}, {selectedReport.state}
                                    </p>
                                  </div>

                                  <div className="space-y-2">
                                    <Label className="text-sm font-medium flex items-center gap-2">
                                      <Calendar className="h-4 w-4" />
                                      Reported
                                    </Label>
                                    <p className="text-sm text-gray-600">
                                      {new Date(selectedReport.createdAt).toLocaleDateString()}
                                    </p>
                                  </div>
                                </div>

                                <div className="space-y-2">
                                  <Label className="text-sm font-medium flex items-center gap-2">
                                    <FileText className="h-4 w-4" />
                                    Description
                                  </Label>
                                  <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded">
                                    {selectedReport.description}
                                  </p>
                                </div>

                                <div className="space-y-2">
                                  <Label htmlFor="admin-notes">Admin Notes</Label>
                                  <Textarea
                                    id="admin-notes"
                                    placeholder="Add notes about this case..."
                                    value={adminNotes}
                                    onChange={(e) => setAdminNotes(e.target.value)}
                                  />
                                </div>

                                <div className="flex gap-2">
                                  <Button
                                    onClick={() => handleStatusUpdate(selectedReport.id, "investigating")}
                                    className="bg-blue-600 hover:bg-blue-700"
                                  >
                                    Start Investigation
                                  </Button>
                                  <Button
                                    onClick={() => handleStatusUpdate(selectedReport.id, "resolved")}
                                    className="bg-green-600 hover:bg-green-700"
                                  >
                                    Mark Resolved
                                  </Button>
                                  <Button
                                    variant="outline"
                                    onClick={() => {
                                      setSelectedReport(null)
                                      setAdminNotes("")
                                    }}
                                  >
                                    Cancel
                                  </Button>
                                </div>
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>
                      </div>

                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {report.location}, {report.lga}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {new Date(report.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="all" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>All Crime Reports</CardTitle>
              <CardDescription>Complete history of crime reports in your jurisdiction</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {allReports.map((report) => (
                  <div key={report.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Badge className={getSeverityColor(report.severity)}>{report.severity.toUpperCase()}</Badge>
                          <Badge className={getStatusColor(report.status)}>{report.status.toUpperCase()}</Badge>
                        </div>
                        <h3 className="font-semibold">{report.crimeType}</h3>
                        <p className="text-sm text-gray-600">{report.description}</p>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span>
                            {report.location}, {report.lga}
                          </span>
                          <span>{new Date(report.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>User Management</CardTitle>
              <CardDescription>Registered users in the system</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {users.map((user) => (
                  <div key={user.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <h3 className="font-semibold">{user.fullName}</h3>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <Phone className="h-4 w-4" />
                            {user.phone}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {user.lga}, {user.state}
                          </span>
                        </div>
                      </div>
                      {user.isAdmin && (
                        <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                          {user.adminRole?.replace("_", " ").toUpperCase()}
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
