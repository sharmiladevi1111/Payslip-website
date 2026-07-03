import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import { MONTHS, calculateTotals } from '../utils/payroll.js'
import './GeneratePayslip.css'

const CURRENT_YEAR = new Date().getFullYear()
const YEARS = Array.from({ length: 6 }, (_, i) => CURRENT_YEAR - 3 + i)

const EMPTY_FORM = {
  employeeName: '',
  employeeId: '',
  designation: '',
  department: '',
  month: MONTHS[new Date().getMonth()],
  year: String(CURRENT_YEAR),
  basicPay: '',
  hra: '',
  allowances: '',
  bonus: '',
  providentFund: '',
  professionalTax: '',
  otherDeductions: '',
}

export default function GeneratePayslip() {
  const { profile } = useApp()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    ...EMPTY_FORM,
    employeeName: profile.employeeName,
    employeeId: profile.employeeId,
    designation: profile.designation,
    department: profile.department,
  })
  const [errors, setErrors] = useState({})
  const [isGenerating, setIsGenerating] = useState(false)

  const update = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }))

  const validate = () => {
    const next = {}
    if (!form.employeeName.trim()) next.employeeName = 'Employee name is required'
    if (!form.employeeId.trim()) next.employeeId = 'Employee ID is required'
    if (!form.designation.trim()) next.designation = 'Designation is required'
    if (!form.department.trim()) next.department = 'Department is required'
    if (!form.basicPay || Number(form.basicPay) <= 0) next.basicPay = 'Enter a valid basic pay'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleReset = () => {
    setForm({
      ...EMPTY_FORM,
      employeeName: profile.employeeName,
      employeeId: profile.employeeId,
      designation: profile.designation,
      department: profile.department,
    })
    setErrors({})
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    setIsGenerating(true)
    const totals = calculateTotals(form)

    // Small delay so the "Your payslip is getting ready" state is visible,
    // mirroring the loading step in the original prototype.
    setTimeout(() => {
      navigate('/payslip-preview', {
        state: { draft: { ...form, ...totals } },
      })
    }, 700)
  }

  if (isGenerating) {
    return (
      <div className="container generating">
        <p>Your Payslip is Getting Ready&hellip;</p>
        <div className="generating__spinner" role="status" aria-label="Generating payslip" />
      </div>
    )
  }

  return (
    <div className="container generate-page">
      <form onSubmit={handleSubmit} noValidate>
        <fieldset className="card form-section">
          <legend>Employee Details</legend>

          <div className="field">
            <label htmlFor="employeeName">Employee Name</label>
            <input id="employeeName" value={form.employeeName} onChange={update('employeeName')} aria-invalid={Boolean(errors.employeeName)} />
            {errors.employeeName && <p className="field-error">{errors.employeeName}</p>}
          </div>

          <div className="field">
            <label htmlFor="employeeId">Employee ID</label>
            <input id="employeeId" value={form.employeeId} onChange={update('employeeId')} aria-invalid={Boolean(errors.employeeId)} />
            {errors.employeeId && <p className="field-error">{errors.employeeId}</p>}
          </div>

          <div className="field">
            <label htmlFor="designation">Designation</label>
            <input id="designation" value={form.designation} onChange={update('designation')} aria-invalid={Boolean(errors.designation)} />
            {errors.designation && <p className="field-error">{errors.designation}</p>}
          </div>

          <div className="field">
            <label htmlFor="department">Department</label>
            <input id="department" value={form.department} onChange={update('department')} aria-invalid={Boolean(errors.department)} />
            {errors.department && <p className="field-error">{errors.department}</p>}
          </div>

          <div className="grid-2">
            <div className="field">
              <label htmlFor="month">Month</label>
              <select id="month" value={form.month} onChange={update('month')}>
                {MONTHS.map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="year">Year</label>
              <select id="year" value={form.year} onChange={update('year')}>
                {YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
              </select>
            </div>
          </div>
        </fieldset>

        <fieldset className="card form-section">
          <legend>Earnings</legend>

          <div className="field">
            <label htmlFor="basicPay">Basic pay ($)</label>
            <input id="basicPay" type="number" min="0" step="0.01" value={form.basicPay} onChange={update('basicPay')} aria-invalid={Boolean(errors.basicPay)} />
            {errors.basicPay && <p className="field-error">{errors.basicPay}</p>}
          </div>

          <div className="field">
            <label htmlFor="hra">HRA ($)</label>
            <input id="hra" type="number" min="0" step="0.01" value={form.hra} onChange={update('hra')} />
          </div>

          <div className="field">
            <label htmlFor="allowances">Allowances ($)</label>
            <input id="allowances" type="number" min="0" step="0.01" value={form.allowances} onChange={update('allowances')} />
          </div>

          <div className="field">
            <label htmlFor="bonus">Bonus (Optional) ($)</label>
            <input id="bonus" type="number" min="0" step="0.01" value={form.bonus} onChange={update('bonus')} />
          </div>
        </fieldset>

        <fieldset className="card form-section">
          <legend>Deductions</legend>

          <div className="field">
            <label htmlFor="providentFund">Provident Fund (PF) ($)</label>
            <input id="providentFund" type="number" min="0" step="0.01" value={form.providentFund} onChange={update('providentFund')} />
          </div>

          <div className="field">
            <label htmlFor="professionalTax">Professional Tax ($)</label>
            <input id="professionalTax" type="number" min="0" step="0.01" value={form.professionalTax} onChange={update('professionalTax')} />
          </div>

          <div className="field">
            <label htmlFor="otherDeductions">Other Deductions ($)</label>
            <input id="otherDeductions" type="number" min="0" step="0.01" value={form.otherDeductions} onChange={update('otherDeductions')} />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">Generate Payslip</button>
            <button type="button" className="btn btn-outline" onClick={handleReset}>Reset</button>
          </div>
        </fieldset>
      </form>
    </div>
  )
}
