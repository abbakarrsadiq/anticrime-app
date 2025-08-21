"use client"

import { Label } from "@/components/ui/label"

import { useState, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Area,
  AreaChart,
} from "recharts"
import { useAuth } from "@/components/auth/auth-context"
import { getAllStates } from "@/lib/nigeria-data"
import { getMockAnalyticsData, calculateCrimeStats } from "@/lib/analytics"
import { MOCK_CRIME_DATA } from "@/lib/mock-data"
import { BarChart3, TrendingUp, TrendingDown, Shield, AlertTriangle, CheckCircle } from "lucide-react"

interface AnalyticsDashboardProps {
  currentState?: string
}

export const AnalyticsDashboard = ({ currentState }: AnalyticsDashboardProps) => {
  const { user } = useAuth()
  const [selectedState, setSelectedState] = useState<string>(currentState || user?.state || "all")
  const [timeRange, setTimeRange] = useState("30d")
  const [viewMode, setViewMode] = useState<"state" | "nationwide">(
    currentState === "Nationwide" ? "nationwide" : "state",
  )

  const states = useMemo(() => getAllStates(), [])
  const analyticsData = useMemo(() => getMockAnalyticsData(), [])

  const currentStats = useMemo(() => {
    if (viewMode === "state" && selectedState !== "all") {
      return calculateCrimeStats(MOCK_CRIME_DATA, selectedState)
    }
    return analyticsData.stats
  }, [selectedState, viewMode, analyticsData.stats])

  const chartConfig = {
    count: {
      label: "Reports",
      color: "hsl(var(--chart-1))",
    },
    resolved: {
      label: "Resolved",
      color: "hsl(var(--chart-2))",
    },
    active: {
      label: "Active",
      color: "hsl(var(--chart-3))",
    },
    investigating: {
      label: "Investigating",
      color: "hsl(var(--chart-4))",
    },
  }

  const crimeTypeData = useMemo(() => {
    return Object.entries(currentStats.byType)
      .map(([type, count]) => ({
        type,
        count,
      }))
      .sort((a, b) => b.count - a.count)
  }, [currentStats.byType])

  const severityData = useMemo(() => {
    const colors = {
      critical: "#ef4444",
      high: "#f97316",
      medium: "#eab308",
      low: "#22c55e",
    }

    return Object.entries(currentStats.bySeverity).map(([severity, count]) => ({
      severity,
      count,
      fill: colors[severity as keyof typeof colors],
    }))
  }, [currentStats.bySeverity])

  const statusData = useMemo(() => {
    return Object.entries(currentStats.byStatus).map(([status, count]) => ({
      status,
      count,
    }))
  }, [currentStats.byStatus])

  const trendData = useMemo(() => {
    return currentStats.trends.map((trend) => ({
      ...trend,
      date: new Date(trend.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    }))
  }, [currentStats.trends])

  const topStates = useMemo(() => {
    return Object.entries(currentStats.byState)
      .map(([state, count]) => ({ state, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5)
  }, [currentStats.byState])

  const safetyScores = useMemo(() => {
    return analyticsData.safetyScores.slice(0, 10)
  }, [analyticsData.safetyScores])

  return (
    <div className="space-y-6">
      {/* Controls */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Crime Analytics
              </CardTitle>
              <CardDescription>Insights and trends to help understand crime patterns in Nigeria</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === "state" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("state")}
              >
                State View
              </Button>
              <Button
                variant={viewMode === "nationwide" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("nationwide")}
              >
                Nationwide
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            {viewMode === "state" && (
              <div className="space-y-2">
                <Label>State</Label>
                <Select value={selectedState} onValueChange={setSelectedState}>
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All States</SelectItem>
                    {states.map((state) => (
                      <SelectItem key={state} value={state}>
                        {state}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
            <div className="space-y-2">
              <Label>Time Range</Label>
              <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7d">Last 7 Days</SelectItem>
                  <SelectItem value="30d">Last 30 Days</SelectItem>
                  <SelectItem value="90d">Last 3 Months</SelectItem>
                  <SelectItem value="1y">Last Year</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Reports</p>
                <p className="text-2xl font-bold">{currentStats.total}</p>
              </div>
              <BarChart3 className="h-8 w-8 text-primary" />
            </div>
            <div className="flex items-center gap-1 mt-2">
              <TrendingUp className="h-4 w-4 text-green-500" />
              <span className="text-xs text-muted-foreground">+12% from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Cases</p>
                <p className="text-2xl font-bold">{currentStats.byStatus.active || 0}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-orange-500" />
            </div>
            <div className="flex items-center gap-1 mt-2">
              <TrendingDown className="h-4 w-4 text-red-500" />
              <span className="text-xs text-muted-foreground">-5% from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Resolved Cases</p>
                <p className="text-2xl font-bold">{currentStats.byStatus.resolved || 0}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
            <div className="flex items-center gap-1 mt-2">
              <TrendingUp className="h-4 w-4 text-green-500" />
              <span className="text-xs text-muted-foreground">+8% from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Resolution Rate</p>
                <p className="text-2xl font-bold">
                  {currentStats.total > 0
                    ? Math.round(((currentStats.byStatus.resolved || 0) / currentStats.total) * 100)
                    : 0}
                  %
                </p>
              </div>
              <Shield className="h-8 w-8 text-primary" />
            </div>
            <div className="flex items-center gap-1 mt-2">
              <TrendingUp className="h-4 w-4 text-green-500" />
              <span className="text-xs text-muted-foreground">+3% from last month</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Crime Types Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Crime Types Distribution</CardTitle>
            <CardDescription>Most reported crime categories</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[250px] sm:h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={crimeTypeData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="type" angle={-45} textAnchor="end" height={80} fontSize={10} interval={0} />
                  <YAxis fontSize={10} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="count" fill="var(--color-count)" radius={4} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Severity Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Severity Distribution</CardTitle>
            <CardDescription>Crime severity breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[250px] sm:h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={severityData}
                    cx="50%"
                    cy="50%"
                    outerRadius={60}
                    dataKey="count"
                    label={({ severity, count, percent }) => `${severity}: ${(percent * 100).toFixed(0)}%`}
                    labelLine={false}
                    fontSize={10}
                  >
                    {severityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Trend Analysis */}
        <Card>
          <CardHeader>
            <CardTitle>Crime Trends</CardTitle>
            <CardDescription>Daily crime reports over the last 30 days</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[250px] sm:h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis
                    dataKey="date"
                    fontSize={10}
                    angle={-45}
                    textAnchor="end"
                    height={60}
                    interval="preserveStartEnd"
                  />
                  <YAxis fontSize={10} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Area
                    type="monotone"
                    dataKey="count"
                    stroke="var(--color-count)"
                    fill="var(--color-count)"
                    fillOpacity={0.3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Status Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Case Status</CardTitle>
            <CardDescription>Current status of reported crimes</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[250px] sm:h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={statusData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" fontSize={10} />
                  <YAxis dataKey="status" type="category" width={60} fontSize={10} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="count" fill="var(--color-count)" radius={4} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Safety Rankings */}
      {viewMode === "nationwide" && (
        <Card>
          <CardHeader>
            <CardTitle>State Safety Rankings</CardTitle>
            <CardDescription>States ranked by safety score (higher is safer)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {safetyScores.map((score, index) => (
                <div
                  key={score.state}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold">
                      {score.rank}
                    </div>
                    <div>
                      <h4 className="font-semibold">{score.state}</h4>
                      <p className="text-sm text-muted-foreground">
                        {score.totalReports} reports • {score.resolvedRate}% resolved
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2">
                      <Badge
                        variant="outline"
                        className={`${
                          score.score >= 80
                            ? "bg-green-500 text-white"
                            : score.score >= 60
                              ? "bg-yellow-500 text-white"
                              : score.score >= 40
                                ? "bg-orange-500 text-white"
                                : "bg-red-500 text-white"
                        }`}
                      >
                        {score.score}/100
                      </Badge>
                    </div>
                    {score.criticalReports > 0 && (
                      <p className="text-xs text-red-500 mt-1">{score.criticalReports} critical cases</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Top Locations */}
      {viewMode === "state" && (
        <Card>
          <CardHeader>
            <CardTitle>Most Reported Areas</CardTitle>
            <CardDescription>
              {selectedState === "all" ? "Nationwide" : selectedState} - Areas with highest crime reports
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {Object.entries(currentStats.byLGA)
                .sort(([, a], [, b]) => b - a)
                .slice(0, 8)
                .map(([location, count], index) => (
                  <div key={location} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-6 h-6 rounded-full bg-muted text-sm font-semibold">
                        {index + 1}
                      </div>
                      <div>
                        <h4 className="font-medium">{location}</h4>
                      </div>
                    </div>
                    <Badge variant="outline">{count} reports</Badge>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Insights */}
      <Card>
        <CardHeader>
          <CardTitle>Key Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-muted rounded-lg">
              <h4 className="font-semibold mb-2">Most Common Crime</h4>
              <p className="text-sm text-muted-foreground">
                {crimeTypeData[0]?.type || "No data"} accounts for{" "}
                {crimeTypeData[0] ? Math.round((crimeTypeData[0].count / currentStats.total) * 100) : 0}% of all reports
              </p>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <h4 className="font-semibold mb-2">Peak Crime Time</h4>
              <p className="text-sm text-muted-foreground">
                Most crimes are reported between 6 PM - 10 PM based on historical data
              </p>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <h4 className="font-semibold mb-2">Response Efficiency</h4>
              <p className="text-sm text-muted-foreground">
                Average case resolution time is 5.2 days with{" "}
                {Math.round(((currentStats.byStatus.resolved || 0) / currentStats.total) * 100)}% success rate
              </p>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <h4 className="font-semibold mb-2">Community Engagement</h4>
              <p className="text-sm text-muted-foreground">
                {Math.round((MOCK_CRIME_DATA.filter((r) => !r.isAnonymous).length / MOCK_CRIME_DATA.length) * 100)}% of
                reports include user identification for follow-up
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
