"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"

export function SearchRepairTickets() {
  const [tickets, setTickets] = useState<any[]>([])
  const [filteredTickets, setFilteredTickets] = useState<any[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [searchType, setSearchType] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [currentUser, setCurrentUser] = useState<any>(null)
  const [editingTicket, setEditingTicket] = useState<any>(null)
  const [editFormData, setEditFormData] = useState<any>({})
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)

  // Load tickets from localStorage on mount and get current user
  useEffect(() => {
    const storedTickets = JSON.parse(localStorage.getItem("repairTickets") || "[]")
    setTickets(storedTickets)
    
    const userData = localStorage.getItem("user")
    if (userData) {
      setCurrentUser(JSON.parse(userData))
    }
  }, [])

  // Apply filters whenever search/filter criteria or tickets change
  useEffect(() => {
    // Apply filters
    let filtered = [...tickets]
    if (searchTerm.trim()) {
      const lowercaseTerm = searchTerm.toLowerCase()
      filtered = filtered.filter((ticket: any) => {
        switch (searchType) {
          case "name":
            return ticket.customerName.toLowerCase().includes(lowercaseTerm)
          case "contact":
            return ticket.contact.toLowerCase().includes(lowercaseTerm)
          case "imei":
            return ticket.imeiNo.toLowerCase().includes(lowercaseTerm)
          case "model":
            return ticket.model.toLowerCase().includes(lowercaseTerm)
          case "service":
            return ticket.serviceName?.toLowerCase().includes(lowercaseTerm)
          case "problem":
            return ticket.problem?.toLowerCase().includes(lowercaseTerm)
          case "condition":
            return ticket.condition?.toLowerCase().includes(lowercaseTerm)
          case "price":
            return String(ticket.price).toLowerCase().includes(lowercaseTerm)
          case "status":
            return ticket.status?.toLowerCase().includes(lowercaseTerm)
          default:
            return (
              ticket.customerName.toLowerCase().includes(lowercaseTerm) ||
              ticket.contact.toLowerCase().includes(lowercaseTerm) ||
              ticket.imeiNo.toLowerCase().includes(lowercaseTerm) ||
              ticket.model.toLowerCase().includes(lowercaseTerm) ||
              ticket.serviceName?.toLowerCase().includes(lowercaseTerm) ||
              ticket.problem?.toLowerCase().includes(lowercaseTerm) ||
              ticket.condition?.toLowerCase().includes(lowercaseTerm) ||
              String(ticket.price).toLowerCase().includes(lowercaseTerm) ||
              ticket.status?.toLowerCase().includes(lowercaseTerm)
            )
        }
      })
    }
    if (statusFilter !== "all") {
      filtered = filtered.filter((ticket: any) => ticket.status === statusFilter)
    }
    setFilteredTickets(filtered)
  }, [tickets, searchTerm, searchType, statusFilter])

  const handleSearch = (term: string, type: string) => {
    setSearchTerm(term)
    setSearchType(type)
  }

  const handleStatusFilter = (status: string) => {
    setStatusFilter(status)
  }

  const updateTicketStatus = (ticketId: string, newStatus: string) => {
    const updatedTickets = tickets.map((ticket) => (ticket.id === ticketId ? { ...ticket, status: newStatus } : ticket))
    localStorage.setItem("repairTickets", JSON.stringify(updatedTickets))
    setTickets(updatedTickets)
    
    // Update filtered tickets immediately with current filters
    let filtered = updatedTickets
    if (searchTerm.trim()) {
      const lowercaseTerm = searchTerm.toLowerCase()
      filtered = filtered.filter((ticket: any) => {
        switch (searchType) {
          case "name":
            return ticket.customerName.toLowerCase().includes(lowercaseTerm)
          case "contact":
            return ticket.contact.toLowerCase().includes(lowercaseTerm)
          case "imei":
            return ticket.imeiNo.toLowerCase().includes(lowercaseTerm)
          case "model":
            return ticket.model.toLowerCase().includes(lowercaseTerm)
          case "service":
            return ticket.serviceName?.toLowerCase().includes(lowercaseTerm)
          case "problem":
            return ticket.problem?.toLowerCase().includes(lowercaseTerm)
          case "condition":
            return ticket.condition?.toLowerCase().includes(lowercaseTerm)
          case "price":
            return String(ticket.price).toLowerCase().includes(lowercaseTerm)
          case "status":
            return ticket.status?.toLowerCase().includes(lowercaseTerm)
          default:
            return (
              ticket.customerName.toLowerCase().includes(lowercaseTerm) ||
              ticket.contact.toLowerCase().includes(lowercaseTerm) ||
              ticket.imeiNo.toLowerCase().includes(lowercaseTerm) ||
              ticket.model.toLowerCase().includes(lowercaseTerm) ||
              ticket.serviceName?.toLowerCase().includes(lowercaseTerm) ||
              ticket.problem?.toLowerCase().includes(lowercaseTerm) ||
              ticket.condition?.toLowerCase().includes(lowercaseTerm) ||
              String(ticket.price).toLowerCase().includes(lowercaseTerm) ||
              ticket.status?.toLowerCase().includes(lowercaseTerm)
            )
        }
      })
    }
    if (statusFilter !== "all") {
      filtered = filtered.filter((ticket: any) => ticket.status === statusFilter)
    }
    setFilteredTickets(filtered)
  }

  const handleEditClick = (ticket: any) => {
    setEditingTicket(ticket)
    setEditFormData({
      customerName: ticket.customerName,
      contact: ticket.contact,
      imeiNo: ticket.imeiNo,
      model: ticket.model,
      problem: ticket.problem,
      condition: ticket.condition,
      price: ticket.price,
      serviceName: ticket.serviceName,
      status: ticket.status,
    })
    setIsEditDialogOpen(true)
  }

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingTicket) return

    const updatedTickets = tickets.map((ticket) =>
      ticket.id === editingTicket.id
        ? {
            ...ticket,
            ...editFormData,
            price: Number.parseFloat(editFormData.price),
          }
        : ticket
    )
    localStorage.setItem("repairTickets", JSON.stringify(updatedTickets))
    setTickets(updatedTickets)
    
    // Update filtered tickets
    let filtered = updatedTickets
    if (searchTerm.trim()) {
      const lowercaseTerm = searchTerm.toLowerCase()
      filtered = filtered.filter((ticket: any) => {
        switch (searchType) {
          case "name":
            return ticket.customerName.toLowerCase().includes(lowercaseTerm)
          case "contact":
            return ticket.contact.toLowerCase().includes(lowercaseTerm)
          case "imei":
            return ticket.imeiNo.toLowerCase().includes(lowercaseTerm)
          case "model":
            return ticket.model.toLowerCase().includes(lowercaseTerm)
          case "service":
            return ticket.serviceName?.toLowerCase().includes(lowercaseTerm)
          case "problem":
            return ticket.problem?.toLowerCase().includes(lowercaseTerm)
          case "condition":
            return ticket.condition?.toLowerCase().includes(lowercaseTerm)
          case "price":
            return String(ticket.price).toLowerCase().includes(lowercaseTerm)
          case "status":
            return ticket.status?.toLowerCase().includes(lowercaseTerm)
          default:
            return (
              ticket.customerName.toLowerCase().includes(lowercaseTerm) ||
              ticket.contact.toLowerCase().includes(lowercaseTerm) ||
              ticket.imeiNo.toLowerCase().includes(lowercaseTerm) ||
              ticket.model.toLowerCase().includes(lowercaseTerm) ||
              ticket.serviceName?.toLowerCase().includes(lowercaseTerm) ||
              ticket.problem?.toLowerCase().includes(lowercaseTerm) ||
              ticket.condition?.toLowerCase().includes(lowercaseTerm) ||
              String(ticket.price).toLowerCase().includes(lowercaseTerm) ||
              ticket.status?.toLowerCase().includes(lowercaseTerm)
            )
        }
      })
    }
    if (statusFilter !== "all") {
      filtered = filtered.filter((ticket: any) => ticket.status === statusFilter)
    }
    setFilteredTickets(filtered)
    setIsEditDialogOpen(false)
    setEditingTicket(null)
  }

  const handleDelete = (ticketId: string, customerName: string) => {
    // Get current tickets from localStorage (most up-to-date)
    const currentTickets = JSON.parse(localStorage.getItem("repairTickets") || "[]")
    const ticketToDelete = currentTickets.find((t: any) => String(t.id) === String(ticketId))
    
    if (!ticketToDelete) {
      alert("Device not found. It may have already been deleted.")
      return
    }

    // Move to trash
    const deletedTickets = JSON.parse(localStorage.getItem("deletedTickets") || "[]")
    const ticketWithDeletedDate = {
      ...ticketToDelete,
      deletedAt: new Date().toISOString(),
    }
    deletedTickets.push(ticketWithDeletedDate)
    localStorage.setItem("deletedTickets", JSON.stringify(deletedTickets))

    // Remove from active tickets
    const updatedTickets = currentTickets.filter((t: any) => String(t.id) !== String(ticketId))
    localStorage.setItem("repairTickets", JSON.stringify(updatedTickets))
    
    // Update state - this will trigger useEffect to update filtered tickets
    setTickets([...updatedTickets])
  }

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
    <div className="space-y-6">
      <Card className="shadow-lg border-0">
        <CardHeader className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-t-lg">
          <CardTitle className="text-2xl flex items-center gap-2">
            <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            Search Devices
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="search" className="font-medium">Search</Label>
              <div className="relative">
                <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              <Input
                id="search"
                placeholder="Enter search term..."
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value, searchType)}
                  className="pl-10 bg-white"
              />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="searchType" className="font-medium">Search By</Label>
              <Select value={searchType} onValueChange={(value) => handleSearch(searchTerm, value)}>
                <SelectTrigger id="searchType" className="bg-white">
                  <SelectValue placeholder="Select search type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Fields</SelectItem>
                  <SelectItem value="name">Customer Name</SelectItem>
                  <SelectItem value="contact">Phone Number</SelectItem>
                  <SelectItem value="imei">IMEI Number</SelectItem>
                  <SelectItem value="model">Model</SelectItem>
                  <SelectItem value="service">Service Name</SelectItem>
                  <SelectItem value="problem">Problem</SelectItem>
                  <SelectItem value="condition">Mobile Condition</SelectItem>
                  <SelectItem value="price">Price</SelectItem>
                  <SelectItem value="status">Status</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="statusFilter" className="font-medium">Filter by Status</Label>
              <Select value={statusFilter} onValueChange={handleStatusFilter}>
                <SelectTrigger id="statusFilter" className="bg-white">
                  <SelectValue placeholder="All statuses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="in_progress">In Progress</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="delivered">Out</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-lg border-0">
        <CardHeader className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-t-lg">
          <CardTitle className="text-2xl flex items-center gap-2">
            <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            Results ({filteredTickets.length} {filteredTickets.length === 1 ? "device" : "devices"})
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          {filteredTickets.length === 0 ? (
            <div className="text-center py-12">
              <svg className="w-16 h-16 mx-auto text-muted-foreground mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="text-muted-foreground text-lg">
                {tickets.length === 0 ? "No repair devices yet." : "No devices found matching your search."}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredTickets.map((ticket) => (
                <div key={ticket.id} className="border-2 rounded-xl p-6 space-y-4 bg-white hover:shadow-lg transition-all hover:border-indigo-300">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md">
                          {ticket.customerName.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <h3 className="font-semibold text-xl">{ticket.customerName}</h3>
                          <Badge className={`${getStatusColor(ticket.status)} font-medium px-2.5 py-0.5 mt-1`}>
                            {ticket.status.replace("_", " ").toUpperCase()}
                          </Badge>
                        </div>
                      </div>
                      <div className="grid gap-3 md:grid-cols-2 text-sm mt-4">
                        <div className="flex items-center gap-2">
                          <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                          </svg>
                          <span className="text-muted-foreground">Contact:</span>
                          <span className="font-medium">{ticket.contact}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
                          </svg>
                          <span className="text-muted-foreground">IMEI:</span>
                          <span className="font-medium">{ticket.imeiNo}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                          </svg>
                          <span className="text-muted-foreground">Model:</span>
                          <span className="font-medium">{ticket.model}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          <span className="text-muted-foreground">Service:</span>
                          <span className="font-medium">{ticket.serviceName}</span>
                        </div>
                      </div>
                      <div className="mt-4 space-y-2">
                        <div className="p-3 bg-slate-50 rounded-lg">
                          <p className="text-sm">
                            <span className="text-muted-foreground font-medium">Technician Notes:</span>
                            <span className="ml-2">{ticket.problem}</span>
                          </p>
                        </div>
                        {ticket.condition && (
                          <div className="p-3 bg-slate-50 rounded-lg">
                            <p className="text-sm">
                              <span className="text-muted-foreground font-medium">Mobile Condition (On Arrival):</span>
                              <span className="ml-2">{ticket.condition}</span>
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="text-right ml-6">
                      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-4 rounded-xl border-2 border-indigo-200">
                        <p className="font-bold text-2xl text-indigo-700">${ticket.price}</p>
                        <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1 justify-end">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          {new Date(ticket.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>

                  {currentUser?.role === "admin" && (
                    <div className="pt-3 border-t space-y-3">
                      <div className="flex items-center gap-3">
                        <Label className="text-sm font-medium whitespace-nowrap">Update Status:</Label>
                        <Select value={ticket.status} onValueChange={(value) => updateTicketStatus(ticket.id, value)}>
                          <SelectTrigger className="w-48 bg-white">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pending">
                              <div className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                      Pending
                              </div>
                            </SelectItem>
                            <SelectItem value="in_progress">
                              <div className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                      In Progress
                              </div>
                            </SelectItem>
                            <SelectItem value="completed">
                              <div className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                Completed
                              </div>
                            </SelectItem>
                            <SelectItem value="delivered">
                              <div className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-gray-500"></span>
                                Out
                              </div>
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="flex items-center gap-2 pt-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEditClick(ticket)}
                          className="hover:bg-indigo-50"
                        >
                          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                          Edit
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button
                              variant="outline"
                              size="sm"
                              className="hover:bg-red-50 hover:text-red-600 hover:border-red-300"
                            >
                              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                              Delete
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete Device</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to delete the device entry for <strong>{ticket.customerName}</strong>? This action will move the device to trash and cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleDelete(ticket.id, ticket.customerName)}
                                className="bg-red-600 hover:bg-red-700"
                              >
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Device</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleEditSubmit} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="edit-customerName" className="font-medium">Customer Name *</Label>
                <Input
                  id="edit-customerName"
                  placeholder="John Doe"
                  value={editFormData.customerName || ""}
                  onChange={(e) => setEditFormData({ ...editFormData, customerName: e.target.value })}
                  required
                  className="bg-white"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-contact" className="font-medium">Contact *</Label>
                <Input
                  id="edit-contact"
                  placeholder="+1234567890"
                  value={editFormData.contact || ""}
                  onChange={(e) => setEditFormData({ ...editFormData, contact: e.target.value })}
                  required
                  className="bg-white"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-imeiNo" className="font-medium">IMEI Number *</Label>
                <Input
                  id="edit-imeiNo"
                  placeholder="123456789012345"
                  value={editFormData.imeiNo || ""}
                  onChange={(e) => setEditFormData({ ...editFormData, imeiNo: e.target.value })}
                  required
                  className="bg-white"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-model" className="font-medium">Model *</Label>
                <Input
                  id="edit-model"
                  placeholder="iPhone 14 Pro"
                  value={editFormData.model || ""}
                  onChange={(e) => setEditFormData({ ...editFormData, model: e.target.value })}
                  required
                  className="bg-white"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-price" className="font-medium">Price *</Label>
                <Input
                  id="edit-price"
                  type="number"
                  step="0.01"
                  placeholder="99.99"
                  value={editFormData.price || ""}
                  onChange={(e) => setEditFormData({ ...editFormData, price: e.target.value })}
                  required
                  className="bg-white"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-serviceName" className="font-medium">Service Name *</Label>
                <Input
                  id="edit-serviceName"
                  placeholder="Screen Repair"
                  value={editFormData.serviceName || ""}
                  onChange={(e) => setEditFormData({ ...editFormData, serviceName: e.target.value })}
                  required
                  className="bg-white"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-status" className="font-medium">Status *</Label>
                <Select 
                  value={editFormData.status || "pending"} 
                  onValueChange={(value) => setEditFormData({ ...editFormData, status: value })}
                >
                  <SelectTrigger id="edit-status" className="bg-white">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="in_progress">In Progress</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="delivered">Out</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-condition" className="font-medium">Mobile Condition (On Arrival)</Label>
              <Textarea
                id="edit-condition"
                placeholder="e.g. Cracked screen, heavy scratches, water damage signs..."
                value={editFormData.condition || ""}
                onChange={(e) => setEditFormData({ ...editFormData, condition: e.target.value })}
                className="bg-white min-h-[80px]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-problem" className="font-medium">Technician Notes *</Label>
              <Textarea
                id="edit-problem"
                placeholder="Describe the problem..."
                value={editFormData.problem || ""}
                onChange={(e) => setEditFormData({ ...editFormData, problem: e.target.value })}
                required
                className="bg-white min-h-[100px]"
              />
            </div>
            <div className="flex justify-end gap-2 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsEditDialogOpen(false)
                  setEditingTicket(null)
                }}
              >
                Cancel
              </Button>
              <Button type="submit" className="bg-indigo-600 hover:bg-indigo-700">
                Save Changes
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
