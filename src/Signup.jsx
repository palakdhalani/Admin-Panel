import React from 'react'
import { Link } from 'react-router-dom'
import './Signup.css';


const Signup = () => {
    const [username, setUsername] = React.useState("")
    const [email, setEmail] = React.useState("")
    const [password, setPassword] = React.useState("")

    const handleSubmit = () => {
        localStorage.setItem("username", username)
        localStorage.setItem("email", email)
        localStorage.setItem("password", password)
        alert("Signup Successful")
        setUsername("")
        setEmail("")
        setPassword("")
    }

  return (
    <>
      <h1 className="signup-title">Signup</h1>
      <div className="signup-container">
        <input
          className="signup-input"
          type="text"
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
          value={username}
        />
        <input
          className="signup-input"
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          value={email}
        />
        <input
          className="signup-input"
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          value={password}
        />
        <button
          className="signup-btn"
          type="submit"
          onClick={handleSubmit}
        >
          <Link to="/" className="signup-link-btn">Submit</Link>
        </button>
        <span className="signup-login-link">
          Already have an account? <Link to="/">Login</Link>
        </span>
      </div>
    </>
  )
}

export default Signup