"use client"

import { useState } from "react"
import FreeRouteFinder from "./FreeRouteFinder"

// ✅ Register Page
const RegisterPage = ({ onRegister, onSwitchToLogin }) => {
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleRegister = (e) => {
    e.preventDefault()
    if (!firstName || !lastName || !email || !password) {
      alert("Please fill in all fields")
      return
    }
    const userData = { firstName, lastName, email, password }
    localStorage.setItem("registeredUser", JSON.stringify(userData))
    alert("Registration successful! Please log in.")
    onRegister()
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 100 }}>
      <h2>Create a Free Route Finder Account</h2>
      <form onSubmit={handleRegister} style={{ backgroundColor: "#f0f0f0", padding: 20, borderRadius: 8, width: 320 }}>
        <input
          type="text"
          placeholder="First Name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          style={{ padding: 10, margin: "8px 0", width: "100%", borderRadius: 4, border: "1px solid #ccc" }}
        />
        <input
          type="text"
          placeholder="Last Name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          style={{ padding: 10, margin: "8px 0", width: "100%", borderRadius: 4, border: "1px solid #ccc" }}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ padding: 10, margin: "8px 0", width: "100%", borderRadius: 4, border: "1px solid #ccc" }}
        />
        <input
          type="password"
          placeholder="Create Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ padding: 10, margin: "8px 0", width: "100%", borderRadius: 4, border: "1px solid #ccc" }}
        />
        <button
          type="submit"
          style={{
            backgroundColor: "#34a853",
            color: "white",
            border: "none",
            padding: 10,
            borderRadius: 4,
            width: "100%",
            cursor: "pointer",
            marginTop: 10,
          }}
        >
          Register
        </button>
        <p style={{ marginTop: 10, textAlign: "center" }}>
          Already have an account?{" "}
          <span onClick={onSwitchToLogin} style={{ color: "#4285f4", cursor: "pointer", textDecoration: "underline" }}>
            Login
          </span>
        </p>
      </form>
    </div>
  )
}

// ✅ Login Page
const LoginPage = ({ onLogin, onSwitchToRegister }) => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    const storedUser = JSON.parse(localStorage.getItem("registeredUser"))
    if (storedUser && email === storedUser.email && password === storedUser.password) {
      onLogin(storedUser.firstName)
    } else {
      alert("Invalid credentials or account not found. Please register first.")
    }
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 100 }}>
      <h2>Login to Free Route Finder</h2>
      <form onSubmit={handleSubmit} style={{ backgroundColor: "#f0f0f0", padding: 20, borderRadius: 8, width: 320 }}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ padding: 10, margin: "10px 0", borderRadius: 4, border: "1px solid #ccc", width: "100%" }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ padding: 10, margin: "10px 0", borderRadius: 4, border: "1px solid #ccc", width: "100%" }}
        />
        <button
          type="submit"
          style={{
            backgroundColor: "#4285f4",
            color: "white",
            border: "none",
            padding: 10,
            borderRadius: 4,
            cursor: "pointer",
            width: "100%",
          }}
        >
          Login
        </button>
        <p style={{ marginTop: 10, textAlign: "center" }}>
          Don't have an account?{" "}
          <span
            onClick={onSwitchToRegister}
            style={{ color: "#34a853", cursor: "pointer", textDecoration: "underline" }}
          >
            Register
          </span>
        </p>
      </form>
    </div>
  )
}

// ✅ Main App
const App = () => {
  const [page, setPage] = useState("register")
  const [loggedInUser, setLoggedInUser] = useState(null)

  if (loggedInUser) return <FreeRouteFinder />
  if (page === "login") return <LoginPage onLogin={setLoggedInUser} onSwitchToRegister={() => setPage("register")} />
  return <RegisterPage onRegister={() => setPage("login")} onSwitchToLogin={() => setPage("login")} />
}

export default App
