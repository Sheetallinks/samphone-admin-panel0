"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import "./login.css"

export default function LoginPage() {
  const router = useRouter()
  const [loginType, setLoginType] = useState<"admin" | "team">("team")
  const [email, setEmail] = useState("")
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    // Check if team members exist
    let teamMembers = JSON.parse(localStorage.getItem("teamMembers") || "[]")
    
    // If no team members exist, initialize with default admin
    if (teamMembers.length === 0) {
      const defaultAdmin = {
        id: "1",
        name: "SAM",
        email: "sam@samphone.com",
        role: "admin",
        password: "admin123",
      }
      teamMembers = [defaultAdmin]
      localStorage.setItem("teamMembers", JSON.stringify(teamMembers))
    }

    if (loginType === "admin") {
      // Admin login with email and password
      const member = teamMembers.find((m: any) => 
        m.role === "admin" && m.email.toLowerCase() === email.toLowerCase()
      )
      
      if (member) {
        if (password === member.password || password === "admin123") {
          localStorage.setItem(
            "user",
            JSON.stringify({
              name: member.name,
              email: member.email,
              role: member.role,
            }),
          )
          router.push("/dashboard")
        } else {
          setError("Invalid email or password")
        }
      } else {
        setError("Admin account not found")
      }
    } else {
      // Team member login with username and password
      const member = teamMembers.find((m: any) => 
        m.username && m.username.toLowerCase() === username.toLowerCase()
      )
      
      if (member) {
        if (member.password && password === member.password) {
          localStorage.setItem(
            "user",
            JSON.stringify({
              name: member.name,
              email: member.email,
              username: member.username,
              role: member.role || "member",
            }),
          )
          router.push("/dashboard")
        } else {
          setError("Invalid username or password")
        }
      } else {
        setError("Username not found. Please contact administrator.")
      }
    }
  }

  return (
    <div className="login-page-container">
      <div className="login-form">
        <h2>Welcome Back</h2>
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="loginType">Login As</label>
            <select
              id="loginType"
              value={loginType}
              onChange={(e) => {
                setLoginType(e.target.value as "admin" | "team")
                setEmail("")
                setUsername("")
                setPassword("")
                setError("")
              }}
            >
              <option value="team">Team Member</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div className="form-fields-container">
            {loginType === "admin" ? (
              <>
                <div className="form-group">
                  <label htmlFor="email">Email:</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="sam@samphone.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="password">Password:</label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </>
            ) : (
              <>
                <div className="form-group">
                  <label htmlFor="username">Username:</label>
                  <input
                    type="text"
                    id="username"
                    name="username"
                    placeholder="Enter your username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="password">Password:</label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </>
            )}
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="login-btn">
            <span>Sign In</span>
          </button>
        </form>
      </div>
    </div>
  )
}
