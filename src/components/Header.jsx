import { Bell, Search, LogOut, Menu, Sun, Moon } from 'lucide-react'
import { useTheme } from '../contexts/ThemeContext'
import './Header.css'

const Header = ({ onLogout, onMenuClick }) => {
  const { isDark, toggleTheme } = useTheme()

  return (
    <header className="header">
      <div className="header-left">
        <button className="header-menu-btn" onClick={onMenuClick}>
          <Menu size={24} />
        </button>
        <div className="header-search">
          <Search size={18} />
          <input type="text" placeholder="Buscar..." />
        </div>
      </div>
      <div className="header-right">
        <button className="header-icon-btn" onClick={toggleTheme} title={isDark ? 'Modo claro' : 'Modo oscuro'}>
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <button className="header-icon-btn">
          <Bell size={20} />
          <span className="header-badge">3</span>
        </button>
        <button className="header-logout-btn" onClick={onLogout}>
          <LogOut size={18} />
          <span>Salir</span>
        </button>
      </div>
    </header>
  )
}

export default Header

