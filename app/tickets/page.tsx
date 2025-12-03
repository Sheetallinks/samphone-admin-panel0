"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { SearchRepairTickets } from "@/components/search-repair-tickets"

export default function TicketsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-balance bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Devices Information
          </h1>
          <p className="text-muted-foreground text-balance">Search and manage all device information</p>
        </div>
        <SearchRepairTickets />
      </div>
    </DashboardLayout>
  )
}
