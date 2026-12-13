import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import Dashboard from './pages/dashboard'
import Login from './pages/login'
import Register from './pages/register'
import RegisterSuccess from './pages/register-success'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/register/success" element={<RegisterSuccess />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="*" element={<h1>Seite nicht gefunden</h1>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
