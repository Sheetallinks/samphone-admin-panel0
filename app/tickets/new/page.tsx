"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { NewRepairTicketForm } from "@/components/new-repair-ticket-form"

export default function NewTicketPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-balance bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">New Repair Device</h1>
          <p className="text-muted-foreground text-balance">Enter customer and device information</p>
        </div>
        <NewRepairTicketForm />
      </div>
    </DashboardLayout>
  )
}
