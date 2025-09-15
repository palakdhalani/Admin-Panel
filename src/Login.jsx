import React from 'react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Login.css';

const Login = () => {

  const [login, setLogin] = useState("")
  const [password, setPassword] = useState("")
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const handleLogin = () => {
    const sUsername = localStorage.getItem("username")
    const sPassword = localStorage.getItem("password")
    if (login === sUsername && password === sPassword) {
      setIsLoggedIn(true)
      alert("Login Successful")
    } else {
      setIsLoggedIn(false)
      alert("Invalid Credentials")
    }
  }

  return (
    <>
      <h1 className="login-title">Login</h1>
      <div className="login-container">
        <input
          className="login-input"
          type="text"
          placeholder='username'
          onChange={(e) => setLogin(e.target.value)}
          value={login}
        />
        <input
          className="login-input"
          type="password"
          placeholder='password'
          onChange={(e) => setPassword(e.target.value)}
          value={password}
        />
        {isLoggedIn
          ? <button className="login-btn" onClick={handleLogin}><Link to="/home" className="login-link-btn">Submit</Link></button>
          : <button className="login-btn" onClick={handleLogin}>Submit</button>
        }
        <span className="login-signup-link"><Link to="/signup">Signup</Link></span>
      </div>
    </>
  )
}

export default Login