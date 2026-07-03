import { Link } from 'react-router-dom'
import logo from '../assets/logo.svg'
import './Footer.css'

const SOCIALS = [
  { label: 'Facebook', path: 'M14 9h3V6h-3c-2 0-3 1-3 3v2H9v3h2v7h3v-7h3l1-3h-4V9c0-.6.4-1 1-1Z' },
  { label: 'WhatsApp', path: 'M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20Z' },
  { label: 'Instagram', path: 'M12 2c2.7 0 3.1 0 4.1.1 1 .1 1.7.2 2.3.5.6.3 1.1.6 1.6 1.1.5.5.8 1 1.1 1.6.3.6.4 1.3.5 2.3.1 1 .1 1.4.1 4.1s0 3.1-.1 4.1c-.1 1-.2 1.7-.5 2.3-.3.6-.6 1.1-1.1 1.6-.5.5-1 .8-1.6 1.1-.6.3-1.3.4-2.3.5-1 .1-1.4.1-4.1.1s-3.1 0-4.1-.1c-1-.1-1.7-.2-2.3-.5-.6-.3-1.1-.6-1.6-1.1-.5-.5-.8-1-1.1-1.6-.3-.6-.4-1.3-.5-2.3C2 15.1 2 14.7 2 12s0-3.1.1-4.1c.1-1 .2-1.7.5-2.3.3-.6.6-1.1 1.1-1.6.5-.5 1-.8 1.6-1.1.6-.3 1.3-.4 2.3-.5C8.9 2 9.3 2 12 2Zm0 3.6A6.4 6.4 0 1 0 12 18.4 6.4 6.4 0 0 0 12 5.6Zm0 2A4.4 4.4 0 1 1 12 16.4 4.4 4.4 0 0 1 12 7.6Zm6.6-2.9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z' },
  { label: 'YouTube', path: 'M23 12s0-3.4-.4-5a2.9 2.9 0 0 0-2-2C18.9 4.6 12 4.6 12 4.6s-6.9 0-8.6.4a2.9 2.9 0 0 0-2 2C1 8.6 1 12 1 12s0 3.4.4 5a2.9 2.9 0 0 0 2 2c1.7.4 8.6.4 8.6.4s6.9 0 8.6-.4a2.9 2.9 0 0 0 2-2c.4-1.6.4-5 .4-5ZM9.8 15.5v-7l6 3.5-6 3.5Z' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Link to="/" className="footer__logo">
            <img src={logo} alt="" width="24" height="24" />
            <span>Pay Gen</span>
          </Link>
        </div>

        <nav className="footer__col" aria-label="Product">
          <Link to="/">Home</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/generate-payslip">Generate Payslip</Link>
          <Link to="/payslip-history">Payslip History</Link>
          <Link to="/help">Help</Link>
        </nav>

        <nav className="footer__col" aria-label="Legal">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms &amp; Conditions</a>
          <a href="#support">Support</a>
        </nav>

        <nav className="footer__col" aria-label="Resources">
          <a href="#contact">Contact us</a>
          <a href="#android">Android App</a>
          <a href="#ios">iOS App</a>
          <a href="#changelog">Changelog</a>
        </nav>

        <div className="footer__col">
          <p className="footer__label">Email</p>
          <a href="mailto:paygen1234@gmail.com">paygen1234@gmail.com</a>
        </div>

        <div className="footer__col">
          <p className="footer__label">Address</p>
          <p className="footer__address">
            45, West Street, Corner<br />
            3rd Floor, Chennai - 600001
          </p>
        </div>
      </div>

      <div className="container footer__social">
        <span className="footer__label">Social</span>
        <div className="footer__icons">
          {SOCIALS.map((s) => (
            <a key={s.label} href={`#${s.label.toLowerCase()}`} aria-label={s.label} className="footer__icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d={s.path} />
              </svg>
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
