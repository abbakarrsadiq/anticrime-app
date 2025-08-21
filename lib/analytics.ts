import type { CrimeReport } from "./storage"
import { MOCK_CRIME_DATA } from "./mock-data"

export interface CrimeStats {
  total: number
  byType: Record<string, number>
  bySeverity: Record<string, number>
  byStatus: Record<string, number>
  byState: Record<string, number>
  byLGA: Record<string, number>
  trends: Array<{ date: string; count: number }>
}

export interface SafetyScore {
  state: string
  lga?: string
  score: number
  totalReports: number
  criticalReports: number
  resolvedRate: number
  rank: number
}

export interface ExtendedSafetyScore extends SafetyScore {
  population?: number
  crimeRate: number
  trend: "improving" | "stable" | "declining"
  lastIncident: Date | null
  safetyGrade: "A+" | "A" | "B+" | "B" | "C+" | "C" | "D" | "F"
}

export const calculateCrimeStats = (reports: CrimeReport[], userState?: string): CrimeStats => {
  const filteredReports = userState ? reports.filter((r) => r.location.state === userState) : reports

  const byType: Record<string, number> = {}
  const bySeverity: Record<string, number> = {}
  const byStatus: Record<string, number> = {}
  const byState: Record<string, number> = {}
  const byLGA: Record<string, number> = {}

  filteredReports.forEach((report) => {
    byType[report.type] = (byType[report.type] || 0) + 1
    bySeverity[report.severity] = (bySeverity[report.severity] || 0) + 1
    byStatus[report.status] = (byStatus[report.status] || 0) + 1
    byState[report.location.state] = (byState[report.location.state] || 0) + 1
    byLGA[`${report.location.lga}, ${report.location.state}`] =
      (byLGA[`${report.location.lga}, ${report.location.state}`] || 0) + 1
  })

  // Generate trend data for last 30 days
  const trends: Array<{ date: string; count: number }> = []
  const now = new Date()

  for (let i = 29; i >= 0; i--) {
    const date = new Date(now)
    date.setDate(date.getDate() - i)
    const dateStr = date.toISOString().split("T")[0]

    const count = filteredReports.filter((report) => {
      const reportDate = new Date(report.createdAt).toISOString().split("T")[0]
      return reportDate === dateStr
    }).length

    trends.push({ date: dateStr, count })
  }

  return {
    total: filteredReports.length,
    byType,
    bySeverity,
    byStatus,
    byState,
    byLGA,
    trends,
  }
}

export const calculateSafetyScores = (reports: CrimeReport[]): SafetyScore[] => {
  const stateGroups: Record<string, CrimeReport[]> = {}

  reports.forEach((report) => {
    if (!stateGroups[report.location.state]) {
      stateGroups[report.location.state] = []
    }
    stateGroups[report.location.state].push(report)
  })

  const scores = Object.entries(stateGroups).map(([state, stateReports]) => {
    const totalReports = stateReports.length
    const criticalReports = stateReports.filter((r) => r.severity === "critical").length
    const resolvedReports = stateReports.filter((r) => r.status === "resolved").length
    const resolvedRate = totalReports > 0 ? (resolvedReports / totalReports) * 100 : 100

    // Calculate safety score (0-100, higher is safer)
    const severityWeight = {
      low: 1,
      medium: 2,
      high: 3,
      critical: 4,
    }

    const totalSeverityScore = stateReports.reduce((sum, report) => {
      return sum + severityWeight[report.severity]
    }, 0)

    const avgSeverity = totalReports > 0 ? totalSeverityScore / totalReports : 0
    const baseScore = Math.max(0, 100 - totalReports * 5 - avgSeverity * 10)
    const score = Math.min(100, baseScore + resolvedRate * 0.2)

    return {
      state,
      score: Math.round(score),
      totalReports,
      criticalReports,
      resolvedRate: Math.round(resolvedRate),
      rank: 0, // Will be set after sorting
    }
  })

  // Sort by score (highest first) and assign ranks
  scores.sort((a, b) => b.score - a.score)
  scores.forEach((score, index) => {
    score.rank = index + 1
  })

  return scores
}

export const calculateLGASafetyScores = (reports: CrimeReport[], selectedState?: string): ExtendedSafetyScore[] => {
  const filteredReports = selectedState ? reports.filter((r) => r.location.state === selectedState) : reports
  const lgaGroups: Record<string, CrimeReport[]> = {}

  filteredReports.forEach((report) => {
    const key = `${report.location.lga}, ${report.location.state}`
    if (!lgaGroups[key]) {
      lgaGroups[key] = []
    }
    lgaGroups[key].push(report)
  })

  const scores = Object.entries(lgaGroups).map(([lgaKey, lgaReports]) => {
    const [lga, state] = lgaKey.split(", ")
    const totalReports = lgaReports.length
    const criticalReports = lgaReports.filter((r) => r.severity === "critical").length
    const resolvedReports = lgaReports.filter((r) => r.status === "resolved").length
    const resolvedRate = totalReports > 0 ? (resolvedReports / totalReports) * 100 : 100

    // Mock population data for crime rate calculation
    const mockPopulation = Math.floor(Math.random() * 500000) + 100000
    const crimeRate = (totalReports / mockPopulation) * 100000 // per 100k people

    // Calculate trend (mock data for demonstration)
    const recentReports = lgaReports.filter((r) => {
      const reportDate = new Date(r.createdAt)
      const thirtyDaysAgo = new Date()
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
      return reportDate >= thirtyDaysAgo
    }).length

    const olderReports = lgaReports.filter((r) => {
      const reportDate = new Date(r.createdAt)
      const sixtyDaysAgo = new Date()
      const thirtyDaysAgo = new Date()
      sixtyDaysAgo.setDate(sixtyDaysAgo.getDate() - 60)
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
      return reportDate >= sixtyDaysAgo && reportDate < thirtyDaysAgo
    }).length

    let trend: "improving" | "stable" | "declining" = "stable"
    if (recentReports < olderReports * 0.8) trend = "improving"
    else if (recentReports > olderReports * 1.2) trend = "declining"

    // Calculate safety score
    const severityWeight = { low: 1, medium: 2, high: 3, critical: 4 }
    const totalSeverityScore = lgaReports.reduce((sum, report) => {
      return sum + severityWeight[report.severity]
    }, 0)

    const avgSeverity = totalReports > 0 ? totalSeverityScore / totalReports : 0
    const baseScore = Math.max(0, 100 - crimeRate * 0.1 - avgSeverity * 8)
    const trendBonus = trend === "improving" ? 5 : trend === "declining" ? -5 : 0
    const score = Math.min(100, Math.max(0, baseScore + resolvedRate * 0.15 + trendBonus))

    // Assign safety grade
    const getSafetyGrade = (score: number): ExtendedSafetyScore["safetyGrade"] => {
      if (score >= 95) return "A+"
      if (score >= 90) return "A"
      if (score >= 85) return "B+"
      if (score >= 80) return "B"
      if (score >= 70) return "C+"
      if (score >= 60) return "C"
      if (score >= 50) return "D"
      return "F"
    }

    // Find last incident
    const lastIncident =
      lgaReports.length > 0 ? new Date(Math.max(...lgaReports.map((r) => new Date(r.createdAt).getTime()))) : null

    return {
      state,
      lga,
      score: Math.round(score),
      totalReports,
      criticalReports,
      resolvedRate: Math.round(resolvedRate),
      population: mockPopulation,
      crimeRate: Math.round(crimeRate * 100) / 100,
      trend,
      lastIncident,
      safetyGrade: getSafetyGrade(score),
      rank: 0, // Will be set after sorting
    }
  })

  // Sort by score (highest first) and assign ranks
  scores.sort((a, b) => b.score - a.score)
  scores.forEach((score, index) => {
    score.rank = index + 1
  })

  return scores
}

export const getMockAnalyticsData = () => {
  return {
    stats: calculateCrimeStats(MOCK_CRIME_DATA),
    safetyScores: calculateSafetyScores(MOCK_CRIME_DATA),
    lgaSafetyScores: calculateLGASafetyScores(MOCK_CRIME_DATA),
    reports: MOCK_CRIME_DATA,
  }
}
