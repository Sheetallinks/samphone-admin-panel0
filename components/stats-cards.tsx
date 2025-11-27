"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useEffect, useState } from "react"

export function StatsCards() {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
    delivered: 0,
  })

  useEffect(() => {
    const updateStats = () => {
      const tickets = JSON.parse(localStorage.getItem("repairTickets") || "[]")
      setStats({
        total: tickets.length,
        pending: tickets.filter((t: any) => t.status === "pending").length,
        inProgress: tickets.filter((t: any) => t.status === "in_progress").length,
        completed: tickets.filter((t: any) => t.status === "completed").length,
        delivered: tickets.filter((t: any) => t.status === "delivered").length,
      })
    }
    updateStats()
    // Update stats when localStorage changes
    const interval = setInterval(updateStats, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
      <Card className="shadow-lg border-0 bg-gradient-to-br from-indigo-50 to-indigo-100">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-indigo-900">Total Devices</CardTitle>
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center shadow-md">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-indigo-700">{stats.total}</div>
          <p className="text-xs text-indigo-600 mt-1">All repair devices</p>
        </CardContent>
      </Card>

      <Card className="shadow-lg border-0 bg-gradient-to-br from-yellow-50 to-yellow-100">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-yellow-900">Pending</CardTitle>
          <div className="w-10 h-10 bg-yellow-500 rounded-lg flex items-center justify-center shadow-md">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-yellow-700">{stats.pending}</div>
          <p className="text-xs text-yellow-600 mt-1">Awaiting service</p>
        </CardContent>
      </Card>

      <Card className="shadow-lg border-0 bg-gradient-to-br from-blue-50 to-blue-100">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-blue-900">In Progress</CardTitle>
          <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center shadow-md">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-blue-700">{stats.inProgress}</div>
          <p className="text-xs text-blue-600 mt-1">Currently being repaired</p>
        </CardContent>
      </Card>

      <Card className="shadow-lg border-0 bg-gradient-to-br from-green-50 to-green-100">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-green-900">Completed</CardTitle>
          <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center shadow-md">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-green-700">{stats.completed}</div>
          <p className="text-xs text-green-600 mt-1">Repairs finished</p>
        </CardContent>
      </Card>

      <Card className="shadow-lg border-0 bg-gradient-to-br from-gray-50 to-gray-100">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-gray-900">Delivered</CardTitle>
          <div className="w-10 h-10 bg-gray-500 rounded-lg flex items-center justify-center shadow-md">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-gray-700">{stats.delivered}</div>
          <p className="text-xs text-gray-600 mt-1">Returned to customers</p>
        </CardContent>
      </Card>
    </div>
  )
}
