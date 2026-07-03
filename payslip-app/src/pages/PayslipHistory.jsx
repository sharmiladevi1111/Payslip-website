import { useMemo, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import { MONTHS, formatCurrency, formatMonthYear } from '../utils/payroll.js'
import './PayslipHistory.css'

export default function PayslipHistory() {
  const { payslips } = useApp()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [month, setMonth] = useState('All Months')
  const [year, setYear] = useState('All Years')

  const years = useMemo(() => {
    const unique = Array.from(new Set(payslips.map((p) => p.year)))
    return unique.sort((a, b) => Number(b) - Number(a))
  }, [payslips])

  const filtered = payslips.filter((p) => {
    const matchesSearch = search.trim() === '' || p.employeeName.toLowerCase().includes(search.toLowerCase()) || p.employeeId.toLowerCase().includes(search.toLowerCase())
    const matchesMonth = month === 'All Months' || p.month === month
    const matchesYear = year === 'All Years' || p.year === year
    return matchesSearch && matchesMonth && matchesYear
  })

  const clearFilters = () => {
    setSearch('')
    setMonth('All Months')
    setYear('All Years')
  }

  const viewPayslip = (payslip) => {
    navigate('/payslip-preview', { state: { payslip } })
  }

  return (
    <div className="container history-page">
      <h1>Payslip History</h1>
      <p className="history-page__subtitle">View and download your previous payslips</p>

      <div className="card history-filters">
        <input
          type="search"
          placeholder="Search by name or employee ID"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={month} onChange={(e) => setMonth(e.target.value)}>
          <option>All Months</option>
          {MONTHS.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
        <select value={year} onChange={(e) => setYear(e.target.value)}>
          <option>All Years</option>
          {years.map((y) => <option key={y} value={y}>{y}</option>)}
        </select>
        <button type="button" className="btn btn-outline" onClick={clearFilters}>Clear Filter</button>
      </div>

      <div className="card history-table">
        <div className="history-table__head">
          <h2>All Payslips ({filtered.length})</h2>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <p>No payslips match your filters yet.</p>
            <Link to="/generate-payslip" className="btn btn-primary">Generate a payslip</Link>
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Pay Period</th>
                <th>Gross Salary</th>
                <th>Deductions</th>
                <th>Net Pay</th>
                <th>Status</th>
                <th>Download</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id}>
                  <td>{formatMonthYear(p.month, p.year)}</td>
                  <td>{formatCurrency(p.totalEarnings)}</td>
                  <td>{formatCurrency(p.totalDeductions)}</td>
                  <td className="history-table__net">{formatCurrency(p.netPay)}</td>
                  <td><span className="badge badge--paid">{p.status}</span></td>
                  <td>
                    <button type="button" className="history-table__download" onClick={() => viewPayslip(p)} aria-label={`Download payslip for ${formatMonthYear(p.month, p.year)}`}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 3v12m0 0-4-4m4 4 4-4M4 19h16" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
