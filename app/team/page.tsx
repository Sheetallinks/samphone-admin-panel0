"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { DashboardLayout } from "@/components/dashboard-layout"
import { TeamManagement } from "@/components/team-management"

export default function TeamPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (userData) {
      const userObj = JSON.parse(userData)
      setUser(userObj)
      if (userObj.role !== "admin") {
        router.push("/dashboard")
      }
    } else {
      router.push("/login")
    }
    setLoading(false)
  }, [router])

  if (loading || !user || user.role !== "admin") {
    return null
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-balance bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Team Management
          </h1>
          <p className="text-muted-foreground text-balance">Manage team members and assign roles</p>
        </div>
        <TeamManagement />
      </div>
    </DashboardLayout>
  )
}
