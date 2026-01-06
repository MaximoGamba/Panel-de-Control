import { useState, useEffect } from 'react'
import { useToast } from '../contexts/ToastContext'
import Sidebar from './Sidebar'
import Header from './Header'
import ToastContainer from './ToastContainer'
import './Layout.css'

const Layout = ({ children, onLogout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(() => {
    return window.innerWidth > 768
  })
  const { showToast } = useToast()

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setSidebarOpen(true)
      } else {
        setSidebarOpen(false)
      }
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const handleLogout = () => {
    showToast('Sesión cerrada correctamente', 'success')
    onLogout()
  }

  return (
    <div className="layout">
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
      <div className="layout-content">
        <Header onLogout={handleLogout} onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <main className="layout-main">
          {children}
        </main>
      </div>
      <ToastContainer />
    </div>
  )
}

export default Layout

