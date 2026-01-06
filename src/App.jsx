import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { ThemeProvider } from './contexts/ThemeContext'
import { ToastProvider } from './contexts/ToastContext'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Products from './pages/Products'
import Layout from './components/Layout'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('isAuthenticated') === 'true'
  })

  useEffect(() => {
    if (isAuthenticated) {
      localStorage.setItem('isAuthenticated', 'true')
    } else {
      localStorage.removeItem('isAuthenticated')
    }
  }, [isAuthenticated])

  return (
    <ThemeProvider>
      <ToastProvider>
        <Router basename="/Panel-de-control-demo">
          <Routes>
        <Route
          path="/login"
          element={
            isAuthenticated ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Login onLogin={() => setIsAuthenticated(true)} />
            )
          }
        />
        <Route
          path="/"
          element={
            <Layout onLogout={() => setIsAuthenticated(false)}>
              {isAuthenticated ? (
                <Navigate to="/dashboard" replace />
              ) : (
                <Navigate to="/login" replace />
              )}
            </Layout>
          }
        />
        <Route
          path="/dashboard"
          element={
            <Layout onLogout={() => setIsAuthenticated(false)}>
              {isAuthenticated ? (
                <Dashboard />
              ) : (
                <Navigate to="/login" replace />
              )}
            </Layout>
          }
        />
        <Route
          path="/products"
          element={
            <Layout onLogout={() => setIsAuthenticated(false)}>
              {isAuthenticated ? (
                <Products />
              ) : (
                <Navigate to="/login" replace />
              )}
            </Layout>
          }
        />
          </Routes>
        </Router>
      </ToastProvider>
    </ThemeProvider>
  )
}

export default App

