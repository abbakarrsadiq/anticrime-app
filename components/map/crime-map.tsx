"use client"

import { useEffect, useRef, useState, useMemo, useCallback } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { MapPin, Filter, Search, AlertTriangle, Shield, Clock } from "lucide-react"
import type { CrimeReport } from "@/lib/storage"
import { MOCK_CRIME_DATA, CRIME_TYPES, SEVERITY_LEVELS, STATUS_OPTIONS } from "@/lib/mock-data"
import { getAllStates } from "@/lib/nigeria-data"

interface MapFilters {
  crimeType: string
  severity: string
  status: string
  state: string
  timeRange: string
}

const getSeverityColor = (severity: string): string => {
  switch (severity) {
    case "critical":
      return "bg-red-500"
    case "high":
      return "bg-orange-500"
    case "medium":
      return "bg-yellow-500"
    case "low":
      return "bg-green-500"
    default:
      return "bg-gray-500"
  }
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case "active":
      return <AlertTriangle className="h-4 w-4" />
    case "investigating":
      return <Clock className="h-4 w-4" />
    case "resolved":
      return <Shield className="h-4 w-4" />
    default:
      return <MapPin className="h-4 w-4" />
  }
}

export const CrimeMap = () => {
  const mapRef = useRef<HTMLDivElement>(null)
  const [selectedCrime, setSelectedCrime] = useState<CrimeReport | null>(null)
  const [showFilters, setShowFilters] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [filters, setFilters] = useState<MapFilters>({
    crimeType: "all",
    severity: "all",
    status: "all",
    state: "all",
    timeRange: "all",
  })

  const states = useMemo(() => getAllStates(), [])

  const filteredCrimes = useMemo(() => {
    return MOCK_CRIME_DATA.filter((crime) => {
      const matchesSearch =
        searchTerm === "" ||
        crime.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        crime.location.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
        crime.type.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesType = filters.crimeType === "all" || crime.type === filters.crimeType
      const matchesSeverity = filters.severity === "all" || crime.severity === filters.severity
      const matchesStatus = filters.status === "all" || crime.status === filters.status
      const matchesState = filters.state === "all" || crime.location.state === filters.state

      let matchesTime = true
      if (filters.timeRange !== "all") {
        const now = new Date()
        const crimeDate = new Date(crime.createdAt)
        const daysDiff = Math.floor((now.getTime() - crimeDate.getTime()) / (1000 * 60 * 60 * 24))

        switch (filters.timeRange) {
          case "24h":
            matchesTime = daysDiff <= 1
            break
          case "7d":
            matchesTime = daysDiff <= 7
            break
          case "30d":
            matchesTime = daysDiff <= 30
            break
        }
      }

      return matchesSearch && matchesType && matchesSeverity && matchesStatus && matchesState && matchesTime
    })
  }, [searchTerm, filters])

  const updateFilter = useCallback((key: keyof MapFilters, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }, [])

  const clearFilters = useCallback(() => {
    setFilters({
      crimeType: "all",
      severity: "all",
      status: "all",
      state: "all",
      timeRange: "all",
    })
    setSearchTerm("")
  }, [])

  // Simulate map initialization
  useEffect(() => {
    if (mapRef.current) {
      // In a real implementation, this would initialize Leaflet or Google Maps
      console.log("Map initialized with", filteredCrimes.length, "crimes")
    }
  }, [filteredCrimes])

  return (
    <div className="space-y-6">
      {/* Search and Filter Controls */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Crime Map
            </CardTitle>
            <Button variant="outline" size="sm" onClick={() => setShowFilters(!showFilters)}>
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search crimes, locations, or descriptions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Filter Controls */}
          {showFilters && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 p-4 bg-muted rounded-lg">
              <div className="space-y-2">
                <Label>Crime Type</Label>
                <Select value={filters.crimeType} onValueChange={(value) => updateFilter("crimeType", value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    {CRIME_TYPES.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Severity</Label>
                <Select value={filters.severity} onValueChange={(value) => updateFilter("severity", value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Levels</SelectItem>
                    {SEVERITY_LEVELS.map((level) => (
                      <SelectItem key={level} value={level}>
                        {level.charAt(0).toUpperCase() + level.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Status</Label>
                <Select value={filters.status} onValueChange={(value) => updateFilter("status", value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    {STATUS_OPTIONS.map((status) => (
                      <SelectItem key={status} value={status}>
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>State</Label>
                <Select value={filters.state} onValueChange={(value) => updateFilter("state", value)}>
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

              <div className="space-y-2">
                <Label>Time Range</Label>
                <Select value={filters.timeRange} onValueChange={(value) => updateFilter("timeRange", value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Time</SelectItem>
                    <SelectItem value="24h">Last 24 Hours</SelectItem>
                    <SelectItem value="7d">Last 7 Days</SelectItem>
                    <SelectItem value="30d">Last 30 Days</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="md:col-span-2 lg:col-span-5 flex justify-end">
                <Button variant="outline" onClick={clearFilters}>
                  Clear Filters
                </Button>
              </div>
            </div>
          )}

          {/* Results Summary */}
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Showing {filteredCrimes.length} crime reports</span>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span>Critical</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                <span>High</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span>Medium</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span>Low</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Map and Crime List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map Container */}
        <div className="lg:col-span-2">
          <Card>
            <CardContent className="p-0">
              <div
                ref={mapRef}
                className="h-[600px] bg-gradient-to-br from-green-50 to-green-100 rounded-lg flex items-center justify-center relative overflow-hidden"
              >
                {/* Simulated Map Background */}
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-10 left-10 w-20 h-20 bg-primary rounded-full opacity-30"></div>
                  <div className="absolute top-32 right-20 w-16 h-16 bg-secondary rounded-full opacity-40"></div>
                  <div className="absolute bottom-20 left-1/3 w-12 h-12 bg-accent rounded-full opacity-50"></div>
                  <div className="absolute bottom-32 right-1/4 w-14 h-14 bg-primary rounded-full opacity-35"></div>
                </div>

                {/* Map Placeholder Content */}
                <div className="text-center z-10">
                  <MapPin className="h-16 w-16 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Interactive Map</h3>
                  <p className="text-muted-foreground mb-4">
                    Real map integration with Leaflet/Google Maps would be implemented here
                  </p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {filteredCrimes.slice(0, 6).map((crime) => (
                      <div
                        key={crime.id}
                        className={`w-4 h-4 rounded-full ${getSeverityColor(crime.severity)} cursor-pointer hover:scale-125 transition-transform`}
                        title={`${crime.type} - ${crime.location.address}`}
                        onClick={() => setSelectedCrime(crime)}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Crime List */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Reports</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 max-h-[600px] overflow-y-auto">
              {filteredCrimes.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <MapPin className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No crime reports match your filters</p>
                </div>
              ) : (
                filteredCrimes.map((crime) => (
                  <div
                    key={crime.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-colors hover:bg-muted ${
                      selectedCrime?.id === crime.id ? "bg-muted border-primary" : ""
                    }`}
                    onClick={() => setSelectedCrime(crime)}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(crime.status)}
                        <h4 className="font-semibold">{crime.type}</h4>
                      </div>
                      <Badge variant="outline" className={`${getSeverityColor(crime.severity)} text-white`}>
                        {crime.severity}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{crime.description}</p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{crime.location.address}</span>
                      <span>{new Date(crime.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          {/* Selected Crime Details */}
          {selectedCrime && (
            <Card>
              <CardHeader>
                <CardTitle>Crime Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Type</Label>
                  <p className="font-semibold">{selectedCrime.type}</p>
                </div>
                <div>
                  <Label>Description</Label>
                  <p className="text-sm">{selectedCrime.description}</p>
                </div>
                <div>
                  <Label>Location</Label>
                  <p className="text-sm">{selectedCrime.location.address}</p>
                  <p className="text-xs text-muted-foreground">
                    {selectedCrime.location.lga}, {selectedCrime.location.state}
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Status</Label>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(selectedCrime.status)}
                      <span className="capitalize">{selectedCrime.status}</span>
                    </div>
                  </div>
                  <Badge variant="outline" className={`${getSeverityColor(selectedCrime.severity)} text-white`}>
                    {selectedCrime.severity}
                  </Badge>
                </div>
                <div>
                  <Label>Reported</Label>
                  <p className="text-sm">{new Date(selectedCrime.createdAt).toLocaleString()}</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
