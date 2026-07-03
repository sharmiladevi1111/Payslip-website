export const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

export function formatCurrency(value) {
  const num = Number(value) || 0
  return `$${num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

export function formatMonthYear(month, year) {
  if (!month || !year) return '—'
  return `${month} ${year}`
}

export function calculateTotals({ basicPay, hra, allowances, bonus, providentFund, professionalTax, otherDeductions }) {
  const earnings = [basicPay, hra, allowances, bonus].map((v) => Number(v) || 0)
  const deductions = [providentFund, professionalTax, otherDeductions].map((v) => Number(v) || 0)

  const totalEarnings = earnings.reduce((sum, v) => sum + v, 0)
  const totalDeductions = deductions.reduce((sum, v) => sum + v, 0)
  const netPay = totalEarnings - totalDeductions

  return { totalEarnings, totalDeductions, netPay }
}
