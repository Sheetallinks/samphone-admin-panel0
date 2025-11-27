"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"

export function TeamManagement() {
  const [teamMembers, setTeamMembers] = useState<any[]>([])
  const [showForm, setShowForm] = useState(false)
  const [currentUser, setCurrentUser] = useState<any>(null)
  const [generatedCredentials, setGeneratedCredentials] = useState<{username: string, password: string, name: string} | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "member",
  })
  const [editingMember, setEditingMember] = useState<any>(null)
  const [editFormData, setEditFormData] = useState<any>({})
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)

  // Function to generate username from name
  const generateUsername = (name: string): string => {
    const base = name.toLowerCase().replace(/\s+/g, '')
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0')
    return `${base}${random}`
  }

  // Function to generate random password
  const generatePassword = (): string => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
    let password = ''
    for (let i = 0; i < 8; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return password
  }

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (userData) {
      setCurrentUser(JSON.parse(userData))
    }

    const storedMembers = JSON.parse(localStorage.getItem("teamMembers") || "[]")
    // Add SAM as default admin if no members exist
    if (storedMembers.length === 0) {
      const defaultAdmin = {
        id: "1",
        name: "SAM",
        email: "sam@samphone.com",
        role: "admin",
        password: "admin123",
      }
      setTeamMembers([defaultAdmin])
      localStorage.setItem("teamMembers", JSON.stringify([defaultAdmin]))
    } else {
      setTeamMembers(storedMembers)
    }
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Check if email already exists
    const emailExists = teamMembers.some(
      (member) => member.email.toLowerCase() === formData.email.toLowerCase()
    )
    if (emailExists) {
      alert("A team member with this email already exists.")
      return
    }

    // Generate username and password for team members (not for admin)
    const username = formData.role === "admin" ? null : generateUsername(formData.name)
    const password = formData.role === "admin" ? "admin123" : generatePassword()

    const newMember = {
      id: Date.now().toString(),
      ...formData,
      username: username,
      password: password,
    }

    const updatedMembers = [...teamMembers, newMember]
    localStorage.setItem("teamMembers", JSON.stringify(updatedMembers))
    setTeamMembers(updatedMembers)

    // Show generated credentials for team members
    if (formData.role !== "admin" && username) {
      setGeneratedCredentials({
        username: username,
        password: password,
        name: formData.name
      })
    }

    setFormData({ name: "", email: "", role: "member" })
    setShowForm(false)
  }

  const updateMemberRole = (memberId: string, newRole: string) => {
    const updatedMembers = teamMembers.map((member) => (member.id === memberId ? { ...member, role: newRole } : member))
    localStorage.setItem("teamMembers", JSON.stringify(updatedMembers))
    setTeamMembers(updatedMembers)
  }

  const removeMember = (memberId: string) => {
    try {
      // Get fresh members from localStorage
      const currentMembers = JSON.parse(localStorage.getItem("teamMembers") || "[]")
      const memberToDelete = currentMembers.find((member: any) => String(member.id) === String(memberId))
      if (!memberToDelete) return

      // Move to trash
      const deletedMembers = JSON.parse(localStorage.getItem("deletedMembers") || "[]")
      const memberWithDeletedDate = {
        ...memberToDelete,
        deletedAt: new Date().toISOString(),
      }
      deletedMembers.push(memberWithDeletedDate)
      localStorage.setItem("deletedMembers", JSON.stringify(deletedMembers))

      // Remove from active members
      const updatedMembers = currentMembers.filter((member: any) => String(member.id) !== String(memberId))
      
      // Update localStorage
      localStorage.setItem("teamMembers", JSON.stringify(updatedMembers))
      
      // Update state with new array reference
      setTeamMembers([...updatedMembers])
    } catch (error) {
      console.error("Error deleting member:", error)
      alert("An error occurred while deleting the team member. Please try again.")
    }
  }

  const handleEditClick = (member: any) => {
    setEditingMember(member)
    setEditFormData({
      name: member.name,
      email: member.email,
      role: member.role,
    })
    setIsEditDialogOpen(true)
  }

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingMember) return

    // Check if email already exists (excluding current member)
    const emailExists = teamMembers.some(
      (member) => member.id !== editingMember.id && member.email.toLowerCase() === editFormData.email.toLowerCase()
    )
    if (emailExists) {
      alert("A team member with this email already exists.")
      return
    }

    const updatedMembers = teamMembers.map((member) =>
      member.id === editingMember.id
        ? {
            ...member,
            name: editFormData.name,
            email: editFormData.email,
            role: editFormData.role,
          }
        : member
    )
    localStorage.setItem("teamMembers", JSON.stringify(updatedMembers))
    setTeamMembers(updatedMembers)
    setIsEditDialogOpen(false)
    setEditingMember(null)
  }

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case "admin":
        return "bg-purple-100 text-purple-800 border border-purple-200"
      case "member":
        return "bg-indigo-100 text-indigo-800 border border-indigo-200"
      default:
        return "bg-gray-100 text-gray-800 border border-gray-200"
    }
  }

  const isAdmin = currentUser?.role === "admin"

  if (!isAdmin) {
    return (
      <Alert>
        <AlertDescription>
          You don't have permission to access this page. Only administrators can manage team members.
        </AlertDescription>
      </Alert>
    )
  }

  return (
    <div className="space-y-6">
      <Card className="shadow-lg border-0">
        <CardHeader className="flex flex-row items-center justify-between bg-gradient-to-r from-indigo-50 to-purple-50 rounded-t-lg">
          <div>
            <CardTitle className="text-2xl">Team Members</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">{teamMembers.length} total members</p>
          </div>
          <Button 
            onClick={() => setShowForm(!showForm)} 
            className="bg-indigo-600 hover:bg-indigo-700 shadow-md"
          >
            {showForm ? "Cancel" : "+ Add Member"}
          </Button>
        </CardHeader>
        <CardContent className="p-6">
          {showForm && (
            <form onSubmit={handleSubmit} className="mb-6 p-6 border-2 border-dashed border-indigo-200 rounded-xl bg-gradient-to-br from-indigo-50/50 to-purple-50/50 space-y-4">
              <h3 className="text-lg font-semibold text-indigo-900 mb-4">Add New Team Member</h3>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name" className="font-medium">Full Name *</Label>
                  <Input
                    id="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="bg-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="font-medium">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="bg-white"
                  />
                  <p className="text-xs text-muted-foreground">Member will use this email to login</p>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="role" className="font-medium">Role *</Label>
                <Select value={formData.role} onValueChange={(value) => setFormData({ ...formData, role: value })}>
                  <SelectTrigger id="role" className="bg-white">
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="member">Team Member (Can view devices and add new devices)</SelectItem>
                    <SelectItem value="admin">Admin (Full access)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button type="submit" className="bg-indigo-600 hover:bg-indigo-700 w-full md:w-auto">
                Add Team Member
              </Button>
            </form>
          )}

          {generatedCredentials && (
            <div className="mb-6 p-6 border-2 border-green-300 rounded-xl bg-gradient-to-br from-green-50 to-emerald-50">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-green-900 mb-1">Credentials Generated!</h3>
                  <p className="text-sm text-green-700">Save these credentials for <strong>{generatedCredentials.name}</strong></p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setGeneratedCredentials(null)}
                  className="hover:bg-green-100"
                >
                  ×
                </Button>
              </div>
              <div className="space-y-3">
                <div className="bg-white p-4 rounded-lg border border-green-200">
                  <Label className="text-xs text-muted-foreground mb-1 block">Username</Label>
                  <div className="flex items-center justify-between">
                    <code className="text-lg font-mono font-bold text-green-700">{generatedCredentials.username}</code>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        navigator.clipboard.writeText(generatedCredentials.username)
                        alert("Username copied to clipboard!")
                      }}
                      className="h-8"
                    >
                      Copy
                    </Button>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-lg border border-green-200">
                  <Label className="text-xs text-muted-foreground mb-1 block">Password</Label>
                  <div className="flex items-center justify-between">
                    <code className="text-lg font-mono font-bold text-green-700">{generatedCredentials.password}</code>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        navigator.clipboard.writeText(generatedCredentials.password)
                        alert("Password copied to clipboard!")
                      }}
                      className="h-8"
                    >
                      Copy
                    </Button>
                  </div>
                </div>
                <p className="text-xs text-green-600 mt-2">⚠️ Please save these credentials. They cannot be retrieved later.</p>
              </div>
            </div>
          )}

          <div className="space-y-3">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="flex items-center justify-between p-5 border-2 rounded-xl hover:bg-gradient-to-r hover:from-indigo-50/50 hover:to-purple-50/50 transition-all shadow-sm hover:shadow-md"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md">
                    {member.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-semibold text-lg">{member.name}</h3>
                      <Badge className={`${getRoleBadgeColor(member.role)} font-medium px-2.5 py-0.5`}>
                        {member.role === "admin" ? "Admin" : "Team Member"}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      {member.email}
                    </p>
                    {member.username && isAdmin && (
                      <div className="mt-2 space-y-1">
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                          Username: <code className="font-mono text-xs font-semibold">{member.username}</code>
                        </p>
                        {member.password && (
                          <p className="text-xs text-muted-foreground flex items-center gap-1">
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                            Password: <code className="font-mono text-xs font-semibold">{member.password}</code>
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {isAdmin && (
                  <div className="flex gap-2 items-center">
                    {member.role !== "admin" && (
                      <Select value={member.role} onValueChange={(value) => updateMemberRole(member.id, value)}>
                        <SelectTrigger className="w-48 bg-white">
                          <SelectValue placeholder="Change role" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="member">Team Member</SelectItem>
                          <SelectItem value="admin">Admin</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEditClick(member)}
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
                          <AlertDialogTitle>Delete Team Member</AlertDialogTitle>
                          <AlertDialogDescription>
                            Are you sure you want to delete <strong>{member.name}</strong>? This action will move the member to trash and cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => removeMember(member.id)}
                            className="bg-red-600 hover:bg-red-700"
                          >
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Team Member</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleEditSubmit} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="edit-name" className="font-medium">Full Name *</Label>
                <Input
                  id="edit-name"
                  placeholder="John Doe"
                  value={editFormData.name || ""}
                  onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                  required
                  className="bg-white"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-email" className="font-medium">Email Address *</Label>
                <Input
                  id="edit-email"
                  type="email"
                  placeholder="john@example.com"
                  value={editFormData.email || ""}
                  onChange={(e) => setEditFormData({ ...editFormData, email: e.target.value })}
                  required
                  className="bg-white"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-role" className="font-medium">Role *</Label>
              <Select 
                value={editFormData.role || "member"} 
                onValueChange={(value) => setEditFormData({ ...editFormData, role: value })}
              >
                <SelectTrigger id="edit-role" className="bg-white">
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="member">Team Member (Can view devices and add new devices)</SelectItem>
                  <SelectItem value="admin">Admin (Full access)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex justify-end gap-2 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsEditDialogOpen(false)
                  setEditingMember(null)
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
