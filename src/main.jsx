import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Home from './pages/Home.jsx'
import Navbar from './components/Navbar.jsx'

createRoot(document.getElementById('root')).render(
 <BrowserRouter>
 <Navbar/>
 <Routes>
  <Route index element={<Home/>}/>
  <Route path='Login' element={<Login/>}/>
  <Route path='Register' element={<Register/>}/>
 </Routes>
 </BrowserRouter>
)
