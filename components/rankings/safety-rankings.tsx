"use client"

import { useState, useMemo, useCallback } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/components/auth/auth-context"
import { getAllStates } from "@/lib/nigeria-data"
import { calculateSafetyScores, calculateLGASafetyScores, type ExtendedSafetyScore } from "@/lib/analytics"
import { MOCK_CRIME_DATA } from "@/lib/mock-data"
import {
  Trophy,
  TrendingUp,
  TrendingDown,
  Minus,
  Shield,
  MapPin,
  AlertTriangle,
  CheckCircle,
  Search,
} from "lucide-react"

export const SafetyRankings = () => {
  const { user } = useAuth()
  const [viewMode, setViewMode] = useState<"states" | "lgas">("states")
  const [selectedState, setSelectedState] = useState<string>(user?.state || "all")
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState<"rank" | "score" | "reports" | "resolved">("rank")

  const states = useMemo(() => getAllStates(), [])

  const stateRankings = useMemo(() => {
    return calculateSafetyScores(MOCK_CRIME_DATA)
  }, [])

  const lgaRankings = useMemo(() => {
    const stateFilter = selectedState === "all" ? undefined : selectedState
    return calculateLGASafetyScores(MOCK_CRIME_DATA, stateFilter)
  }, [selectedState])

  const filteredRankings = useMemo(() => {
    const rankings = viewMode === "states" ? stateRankings : lgaRankings

    const filtered = rankings.filter((item) => {
      const searchTarget = viewMode === "states" ? item.state.toLowerCase() : `${item.lga} ${item.state}`.toLowerCase()
      return searchTarget.includes(searchTerm.toLowerCase())
    })

    // Sort based on selected criteria
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "score":
          return b.score - a.score
        case "reports":
          return b.totalReports - a.totalReports
        case "resolved":
          return b.resolvedRate - a.resolvedRate
        default:
          return a.rank - b.rank
      }
    })

    return filtered
  }, [viewMode, stateRankings, lgaRankings, searchTerm, sortBy])

  const getScoreColor = useCallback((score: number) => {
    if (score >= 90) return "bg-green-500 text-white"
    if (score >= 80) return "bg-green-400 text-white"
    if (score >= 70) return "bg-yellow-500 text-white"
    if (score >= 60) return "bg-orange-500 text-white"
    return "bg-red-500 text-white"
  }, [])

  const getTrendIcon = useCallback((trend: ExtendedSafetyScore["trend"]) => {
    switch (trend) {
      case "improving":
        return <TrendingUp className="h-4 w-4 text-green-500" />
      case "declining":
        return <TrendingDown className="h-4 w-4 text-red-500" />
      default:
        return <Minus className="h-4 w-4 text-muted-foreground" />
    }
  }, [])

  const getRankIcon = useCallback((rank: number) => {
    if (rank === 1) return <Trophy className="h-5 w-5 text-yellow-500" />
    if (rank === 2) return <Trophy className="h-5 w-5 text-gray-400" />
    if (rank === 3) return <Trophy className="h-5 w-5 text-amber-600" />
    return <div className="w-5 h-5 flex items-center justify-center text-sm font-bold">{rank}</div>
  }, [])

  return (
    <div className="space-y-6">
      {/* Header and Controls */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Safety Rankings
              </CardTitle>
              <CardDescription>Comprehensive safety scores and rankings across Nigeria</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === "states" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("states")}
              >
                States
              </Button>
              <Button
                variant={viewMode === "lgas" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("lgas")}
              >
                LGAs
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label>Search</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder={`Search ${viewMode}...`}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {viewMode === "lgas" && (
              <div className="space-y-2">
                <Label>Filter by State</Label>
                <Select value={selectedState} onValueChange={setSelectedState}>
                  <SelectTrigger>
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
              <Label>Sort by</Label>
              <Select value={sortBy} onValueChange={(value: any) => setSortBy(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rank">Rank</SelectItem>
                  <SelectItem value="score">Safety Score</SelectItem>
                  <SelectItem value="reports">Total Reports</SelectItem>
                  <SelectItem value="resolved">Resolution Rate</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Results</Label>
              <div className="flex items-center h-10 px-3 py-2 border rounded-md bg-muted">
                <span className="text-sm text-muted-foreground">
                  {filteredRankings.length} {viewMode}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Top Performers */}
      <Card>
        <CardHeader>
          <CardTitle>Top Performers</CardTitle>
          <CardDescription>{viewMode === "states" ? "Safest states" : "Safest LGAs"} in Nigeria</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {filteredRankings.slice(0, 3).map((item, index) => (
              <div
                key={`${item.state}-${item.lga || ""}`}
                className={`p-6 rounded-lg border-2 ${
                  index === 0
                    ? "border-yellow-500 bg-yellow-50"
                    : index === 1
                      ? "border-gray-400 bg-gray-50"
                      : "border-amber-600 bg-amber-50"
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  {getRankIcon(item.rank)}
                  <Badge variant="outline" className={getScoreColor(item.score)}>
                    {item.score}/100
                  </Badge>
                </div>
                <h3 className="font-semibold text-lg mb-2">
                  {viewMode === "states" ? item.state : `${item.lga}, ${item.state}`}
                </h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center justify-between">
                    <span>Reports:</span>
                    <span>{item.totalReports}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Resolved:</span>
                    <span>{item.resolvedRate}%</span>
                  </div>
                  {viewMode === "lgas" && "trend" in item && (
                    <div className="flex items-center justify-between">
                      <span>Trend:</span>
                      <div className="flex items-center gap-1">
                        {getTrendIcon(item.trend)}
                        <span className="capitalize">{item.trend}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Complete Rankings */}
      <Card>
        <CardHeader>
          <CardTitle>Complete Rankings</CardTitle>
          <CardDescription>All {viewMode} ranked by safety score</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredRankings.map((item) => (
              <div
                key={`${item.state}-${item.lga || ""}`}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground font-bold">
                    {item.rank <= 3 ? getRankIcon(item.rank) : item.rank}
                  </div>
                  <div>
                    <h4 className="font-semibold">
                      {viewMode === "states" ? item.state : `${item.lga}, ${item.state}`}
                    </h4>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        <span>{item.totalReports} reports</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <CheckCircle className="h-3 w-3" />
                        <span>{item.resolvedRate}% resolved</span>
                      </div>
                      {item.criticalReports > 0 && (
                        <div className="flex items-center gap-1">
                          <AlertTriangle className="h-3 w-3 text-red-500" />
                          <span>{item.criticalReports} critical</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  {viewMode === "lgas" && "trend" in item && (
                    <div className="flex items-center gap-1">
                      {getTrendIcon(item.trend)}
                      <span className="text-sm capitalize">{item.trend}</span>
                    </div>
                  )}

                  {viewMode === "lgas" && "safetyGrade" in item && (
                    <Badge variant="outline" className="font-bold">
                      {item.safetyGrade}
                    </Badge>
                  )}

                  <Badge variant="outline" className={getScoreColor(item.score)}>
                    {item.score}/100
                  </Badge>
                </div>
              </div>
            ))}

            {filteredRankings.length === 0 && (
              <div className="text-center py-12">
                <Shield className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-semibold mb-2">No results found</h3>
                <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Methodology */}
      <Card>
        <CardHeader>
          <CardTitle>Safety Score Methodology</CardTitle>
          <CardDescription>How we calculate safety scores and rankings</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-semibold">Scoring Factors</h4>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span>Crime Volume (40%)</span>
                  <span className="text-muted-foreground">Total reported incidents</span>
                </div>
                <div className="flex justify-between">
                  <span>Severity Weight (30%)</span>
                  <span className="text-muted-foreground">Critical vs minor crimes</span>
                </div>
                <div className="flex justify-between">
                  <span>Resolution Rate (20%)</span>
                  <span className="text-muted-foreground">Cases successfully resolved</span>
                </div>
                <div className="flex justify-between">
                  <span>Trend Analysis (10%)</span>
                  <span className="text-muted-foreground">Improving vs declining</span>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold">Grade Scale</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-3">
                  <Badge className="bg-green-500 text-white">A+</Badge>
                  <span>95-100: Exceptionally Safe</span>
                </div>
                <div className="flex items-center gap-3">
                  <Badge className="bg-green-400 text-white">A</Badge>
                  <span>90-94: Very Safe</span>
                </div>
                <div className="flex items-center gap-3">
                  <Badge className="bg-yellow-500 text-white">B+/B</Badge>
                  <span>80-89: Generally Safe</span>
                </div>
                <div className="flex items-center gap-3">
                  <Badge className="bg-orange-500 text-white">C+/C</Badge>
                  <span>60-79: Moderate Risk</span>
                </div>
                <div className="flex items-center gap-3">
                  <Badge className="bg-red-500 text-white">D/F</Badge>
                  <span>Below 60: High Risk</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
