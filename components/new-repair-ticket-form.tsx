"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function NewRepairTicketForm() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    customerName: "",
    contact: "",
    imeiNo: "",
    model: "",
    condition: "",
    problem: "",
    price: "",
  })
  const [selectedServices, setSelectedServices] = useState<string[]>([])

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Validate IMEI: must be exactly 15 digits
    const imeiRegex = /^\d{15}$/
    if (!imeiRegex.test(formData.imeiNo)) {
      alert("IMEI Number must be exactly 15 digits.")
      return
    }

    if (selectedServices.length === 0) {
      alert("Please select at least one service.")
      return
    }

    const newTicket = {
      id: Date.now().toString(),
      ...formData,
      serviceName: selectedServices.join(", "),
      price: Number.parseFloat(formData.price),
      status: "pending",
      createdAt: new Date().toISOString(),
    }

    const existingTickets = JSON.parse(localStorage.getItem("repairTickets") || "[]")
    localStorage.setItem("repairTickets", JSON.stringify([newTicket, ...existingTickets]))

    router.push("/dashboard")
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <Card className="shadow-lg border-0">
      <CardHeader className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-t-lg">
        <CardTitle className="text-2xl flex items-center gap-2">
          <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Customer & Device Information
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="customerName">Customer Name *</Label>
              <Input
                id="customerName"
                name="customerName"
                placeholder="John Doe"
                value={formData.customerName}
                onChange={handleChange}
                required
                className="bg-white"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact">Contact Number *</Label>
              <Input
                id="contact"
                name="contact"
                type="tel"
                placeholder="+1 234 567 8900"
                value={formData.contact}
                onChange={handleChange}
                required
                className="bg-white"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="imeiNo">IMEI Number *</Label>
              <Input
                id="imeiNo"
                name="imeiNo"
                placeholder="123456789012345"
                value={formData.imeiNo}
                onChange={handleChange}
                required
                className="bg-white"
                maxLength={15}
                inputMode="numeric"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="model">Model *</Label>
              <Input
                id="model"
                name="model"
                placeholder="iPhone 14 Pro"
                value={formData.model}
                onChange={handleChange}
                required
                className="bg-white"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="serviceName">Service Name(s) *</Label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-white rounded-md border p-3">
                {[
                  "LCD Repair",
                  "Phone dead",
                  "Restarting problem",
                  "Software problem",
                  "Camera",
                  "Back Panel",
                  "Mobile Body Replacement",
                  "Network Issue",
                  "Battery Replacement",
                  "Charging Port & Power issue",
                  "Software & Os troubleshooting",
                  "Speaker repair",
                  "Water Damage Treatment",
                ].map((service) => (
                  <label key={service} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      className="h-4 w-4"
                      checked={selectedServices.includes(service)}
                      onChange={() => toggleService(service)}
                    />
                    <span>{service}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="price">Price for Service *</Label>
              <Input
                id="price"
                name="price"
                type="number"
                step="0.01"
                placeholder="99.99"
                value={formData.price}
                onChange={handleChange}
                required
                className="bg-white"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="problem">Technician Notes *</Label>
            <Textarea
              id="problem"
              name="problem"
              placeholder="Describe the issue with the device..."
              value={formData.problem}
              onChange={handleChange}
              rows={4}
              required
              className="bg-white"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="condition">Mobile Condition (On Arrival)</Label>
            <Textarea
              id="condition"
              name="condition"
              placeholder="e.g. Cracked screen, heavy scratches, water damage signs..."
              value={formData.condition}
              onChange={handleChange}
              rows={3}
              className="bg-white"
            />
          </div>

          <div className="flex gap-4 pt-4 border-t">
            <Button type="submit" className="bg-indigo-600 hover:bg-indigo-700 shadow-md px-8">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Create Device Entry
            </Button>
            <Button type="button" variant="outline" onClick={() => router.push("/dashboard")} className="px-8">
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
