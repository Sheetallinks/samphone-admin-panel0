"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useEffect, useState } from "react"

export function RepairTicketList() {
  const [tickets, setTickets] = useState<any[]>([])

  useEffect(() => {
    const storedTickets = JSON.parse(localStorage.getItem("repairTickets") || "[]")
    // Show only the 5 most recent tickets
    setTickets(storedTickets.slice(0, 5))
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800 border border-yellow-200"
      case "in_progress":
        return "bg-blue-100 text-blue-800 border border-blue-200"
      case "completed":
        return "bg-green-100 text-green-800 border border-green-200"
      case "delivered":
        return "bg-gray-100 text-gray-800 border border-gray-200"
      default:
        return "bg-gray-100 text-gray-800 border border-gray-200"
    }
  }

  return (
    <Card className="shadow-lg border-0">
      <CardHeader className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-t-lg">
          <CardTitle className="text-2xl flex items-center gap-2">
            <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            Recent Devices Information
          </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        {tickets.length === 0 ? (
          <div className="text-center py-12">
            <svg className="w-16 h-16 mx-auto text-muted-foreground mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p className="text-muted-foreground text-lg">No repair devices yet. Create your first device!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {tickets.map((ticket) => (
              <div
                key={ticket.id}
                className="flex items-center justify-between p-5 border-2 rounded-xl hover:bg-gradient-to-r hover:from-indigo-50/50 hover:to-purple-50/50 transition-all shadow-sm hover:shadow-md hover:border-indigo-300"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md">
                    {ticket.customerName.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-lg">{ticket.customerName}</h3>
                      <Badge className={`${getStatusColor(ticket.status)} font-medium px-2.5 py-0.5`}>
                        {ticket.status.replace("_", " ").toUpperCase()}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      <span className="font-medium">{ticket.model}</span> • {ticket.problem?.substring(0, 50)}
                      {ticket.problem && ticket.problem.length > 50 ? "..." : ""}
                    </p>
                    {ticket.condition && (
                      <p className="text-xs text-muted-foreground mt-1">
                        <span className="font-medium">Condition:</span>{" "}
                        <span>{ticket.condition.substring(0, 60)}{ticket.condition.length > 60 ? "..." : ""}</span>
                      </p>
                    )}
                    <p className="text-xs text-muted-foreground mt-1 flex items-center gap-3">
                      <span>IMEI: {ticket.imeiNo}</span>
                      <span>•</span>
                      <span>Contact: {ticket.contact}</span>
                    </p>
                  </div>
                </div>
                <div className="text-right ml-4">
                  <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-3 rounded-lg border border-indigo-200">
                    <p className="font-bold text-xl text-indigo-700">${ticket.price}</p>
                    <p className="text-xs text-muted-foreground mt-1">{ticket.serviceName}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
