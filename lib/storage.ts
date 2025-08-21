export interface User {
  id: string
  firstName: string
  lastName: string
  fullName: string
  phone: string
  state: string
  lga: string
  address: string
  isAdmin?: boolean
  adminRole?: "district_head" | "police" | "security_agency"
  jurisdiction?: string
  department?: string
  role?: "user" | "district_head" | "law_enforcement"
  createdAt: Date
}

export interface CrimeReport {
  id: string
  userId: string
  type: string
  description: string
  location: {
    lat: number
    lng: number
    address: string
    state: string
    lga: string
  }
  status: "active" | "resolved" | "investigating"
  severity: "low" | "medium" | "high" | "critical"
  isAnonymous: boolean
  createdAt: Date
  updatedAt: Date
}

export interface AreaReview {
  id: string
  userId: string
  location: {
    lat: number
    lng: number
    address: string
    state: string
    lga: string
  }
  rating: number
  comment: string
  category: "safety" | "infrastructure" | "general"
  createdAt: Date
}

class StorageManager {
  private dbName = "AntiCrimeDB"
  private version = 1
  private db: IDBDatabase | null = null

  async initDB(): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.version)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => {
        this.db = request.result
        resolve()
      }

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result

        if (!db.objectStoreNames.contains("users")) {
          const userStore = db.createObjectStore("users", { keyPath: "id" })
          userStore.createIndex("isAdmin", "isAdmin", { unique: false })
          userStore.createIndex("adminRole", "adminRole", { unique: false })
          userStore.createIndex("jurisdiction", "jurisdiction", { unique: false })
          userStore.createIndex("department", "department", { unique: false })
        }

        if (!db.objectStoreNames.contains("crimeReports")) {
          const crimeStore = db.createObjectStore("crimeReports", { keyPath: "id" })
          crimeStore.createIndex("userId", "userId", { unique: false })
          crimeStore.createIndex("state", "location.state", { unique: false })
          crimeStore.createIndex("status", "status", { unique: false })
        }

        if (!db.objectStoreNames.contains("areaReviews")) {
          const reviewStore = db.createObjectStore("areaReviews", { keyPath: "id" })
          reviewStore.createIndex("userId", "userId", { unique: false })
          reviewStore.createIndex("state", "location.state", { unique: false })
        }
      }
    })
  }

  async saveUser(user: User): Promise<void> {
    if (!this.db) await this.initDB()

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(["users"], "readwrite")
      const store = transaction.objectStore("users")
      const request = store.put(user)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve()
    })
  }

  async getUser(id: string): Promise<User | null> {
    if (!this.db) await this.initDB()

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(["users"], "readonly")
      const store = transaction.objectStore("users")
      const request = store.get(id)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve(request.result || null)
    })
  }

  async getUserByPhone(phone: string): Promise<User | null> {
    if (!this.db) await this.initDB()

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(["users"], "readonly")
      const store = transaction.objectStore("users")
      const request = store.getAll()

      request.onerror = () => reject(request.error)
      request.onsuccess = () => {
        const users = request.result as User[]
        const user = users.find((u) => u.phone === phone)
        resolve(user || null)
      }
    })
  }

  async saveCrimeReport(report: CrimeReport): Promise<void> {
    if (!this.db) await this.initDB()

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(["crimeReports"], "readwrite")
      const store = transaction.objectStore("crimeReports")
      const request = store.put(report)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve()
    })
  }

  async getCrimeReports(filters?: {
    state?: string
    userId?: string
    status?: string
  }): Promise<CrimeReport[]> {
    if (!this.db) await this.initDB()

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(["crimeReports"], "readonly")
      const store = transaction.objectStore("crimeReports")
      const request = store.getAll()

      request.onerror = () => reject(request.error)
      request.onsuccess = () => {
        let reports = request.result as CrimeReport[]

        if (filters) {
          reports = reports.filter((report) => {
            if (filters.state && report.location.state !== filters.state) return false
            if (filters.userId && report.userId !== filters.userId) return false
            if (filters.status && report.status !== filters.status) return false
            return true
          })
        }

        resolve(reports)
      }
    })
  }

  async saveAreaReview(review: AreaReview): Promise<void> {
    if (!this.db) await this.initDB()

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(["areaReviews"], "readwrite")
      const store = transaction.objectStore("areaReviews")
      const request = store.put(review)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve()
    })
  }

  // Session management using localStorage
  setCurrentUser(user: User): void {
    localStorage.setItem("currentUser", JSON.stringify(user))
    sessionStorage.setItem("isAuthenticated", "true")
  }

  getCurrentUser(): User | null {
    const userStr = localStorage.getItem("currentUser")
    return userStr ? JSON.parse(userStr) : null
  }

  isAuthenticated(): boolean {
    return sessionStorage.getItem("isAuthenticated") === "true"
  }

  logout(): void {
    localStorage.removeItem("currentUser")
    sessionStorage.removeItem("isAuthenticated")
  }
}

class AdminStorageManager {
  private storage = new StorageManager()

  async getPendingReports(): Promise<CrimeReport[]> {
    return this.storage.getCrimeReports({ status: "active" })
  }

  async updateReportStatus(reportId: string, status: CrimeReport["status"], adminNotes?: string): Promise<void> {
    const reports = await this.storage.getCrimeReports()
    const report = reports.find((r) => r.id === reportId)

    if (report) {
      report.status = status
      report.updatedAt = new Date()
      // Store admin notes in localStorage for now
      if (adminNotes) {
        localStorage.setItem(`admin_notes_${reportId}`, adminNotes)
      }
      await this.storage.saveCrimeReport(report)
    }
  }

  async getUsers(): Promise<User[]> {
    // Get all users from IndexedDB
    const db = await this.openDB()
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(["users"], "readonly")
      const store = transaction.objectStore("users")
      const request = store.getAll()

      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve(request.result as User[])
    })
  }

  private async openDB(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open("AntiCrimeDB", 1)
      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve(request.result)
    })
  }
}

export const storage = new StorageManager()
export const adminStorage = new AdminStorageManager()
