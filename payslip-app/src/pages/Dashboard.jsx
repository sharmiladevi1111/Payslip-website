import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import { formatCurrency, formatMonthYear } from '../utils/payroll.js'
import './Dashboard.css'

export default function Dashboard() {
  const { profile, payslips } = useApp()

  const latest = payslips[0]
  const totalPayslips = payslips.length
  const ytdNet = payslips.reduce((sum, p) => sum + p.netPay, 0)
  const ytdGross = payslips.reduce((sum, p) => sum + p.totalEarnings, 0)

  const stats = [
    { label: 'Latest Payslip', value: latest ? formatCurrency(latest.netPay) : '—', sub: latest ? formatMonthYear(latest.month, latest.year) : 'No payslips yet' },
    { label: 'Total Payslips', value: totalPayslips, sub: 'Generated so far' },
    { label: 'Year-to-date Gross', value: formatCurrency(ytdGross), sub: 'Across all payslips' },
    { label: 'Year-to-date Net', value: formatCurrency(ytdNet), sub: 'After deductions' },
  ]

  return (
    <div className="dashboard container">
      <h1>
        Welcome back, <span className="dashboard__name">{profile.employeeName}</span>
      </h1>
      <p className="dashboard__subtitle">Here's an overview of your payroll information</p>

      <div className="dashboard__stats">
        {stats.map((s) => (
          <div className="card stat-card" key={s.label}>
            <div className="stat-card__head">
              <span>{s.label}</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4v5h5M20 20v-5h-5M4.5 9a7.5 7.5 0 0 1 13-4.5M19.5 15a7.5 7.5 0 0 1-13 4.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <p className="stat-card__value">{s.value}</p>
            <p className="stat-card__sub">{s.sub}</p>
          </div>
        ))}
      </div>

      <div className="card recent-payslips">
        <div className="recent-payslips__header">
          <h2>Recent Payslips</h2>
          <Link to="/payslip-history">View all</Link>
        </div>

        {payslips.length === 0 ? (
          <div className="empty-state">
            <p>You haven't generated any payslips yet.</p>
            <Link to="/generate-payslip" className="btn btn-primary">Generate your first payslip</Link>
          </div>
        ) : (
          <ul className="recent-payslips__list">
            {payslips.slice(0, 5).map((p) => (
              <li key={p.id}>
                <div>
                  <p className="recent-payslips__period">{formatMonthYear(p.month, p.year)}</p>
                  <p className="recent-payslips__meta">
                    Gross: {formatCurrency(p.totalEarnings)} &middot; Deductions: {formatCurrency(p.totalDeductions)}
                  </p>
                </div>
                <div className="recent-payslips__right">
                  <span className="recent-payslips__amount">{formatCurrency(p.netPay)}</span>
                  <span className="badge badge--paid">{p.status}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
