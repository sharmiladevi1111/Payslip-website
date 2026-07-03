import { NavLink, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import logo from '../assets/logo.svg'
import './Navbar.css'

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/generate-payslip', label: 'Generate payslip' },
  { to: '/payslip-history', label: 'payslip History' },
  { to: '/help', label: 'Help' },
]

export default function Navbar() {
  const { isAuthenticated, logout } = useApp()
  const navigate = useNavigate()

  const handleAuthClick = () => {
    if (isAuthenticated) {
      logout()
      navigate('/')
    } else {
      navigate('/login')
    }
  }

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <NavLink to="/" className="navbar__brand">
          <img src={logo} alt="" width="26" height="26" />
          <span>Pay Gen</span>
        </NavLink>

        <nav className="navbar__links" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => 'navbar__link' + (isActive ? ' is-active' : '')}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar__actions">
          <NavLink
            to="/profile"
            className="navbar__avatar"
            aria-label="Profile"
            title="Profile"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0 2c-4.4 0-9 2.2-9 5v3h18v-3c0-2.8-4.6-5-9-5Z" />
            </svg>
          </NavLink>
          <button type="button" className="btn btn-primary navbar__login" onClick={handleAuthClick}>
            {isAuthenticated ? 'Logout' : 'Login'}
          </button>
        </div>
      </div>
    </header>
  )
}
