import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './Login'
import Signup from './Signup'
import Home from './home'
import Admin from './admin'
import Navbar from './Navbar'
import './index.css'
import AdminProduct from './AdminProduct'

const App = () => {
  return (
    <>
      <BrowserRouter>
          <Navbar />
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/home" element={<Home />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/admin/products" element={<AdminProduct />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App