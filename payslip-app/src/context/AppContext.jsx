import { createContext, useContext, useEffect, useState } from 'react'

const AppContext = createContext(null)

const STORAGE_KEYS = {
  session: 'paygen_session',
  profile: 'paygen_profile',
  payslips: 'paygen_payslips',
}

const DEFAULT_PROFILE = {
  employeeName: 'Gayathiri S',
  employeeId: 'EMP-2024-100',
  designation: 'Senior Software Engineer',
  department: 'Engineering',
  phone: '+91 90887 64535',
  email: 'gayathiri@company.com',
  companyName: 'SMKG Group of Company',
}

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function writeJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function AppProvider({ children }) {
  const [session, setSession] = useState(() => readJSON(STORAGE_KEYS.session, null))
  const [profile, setProfile] = useState(() => readJSON(STORAGE_KEYS.profile, DEFAULT_PROFILE))
  const [payslips, setPayslips] = useState(() => readJSON(STORAGE_KEYS.payslips, []))

  useEffect(() => writeJSON(STORAGE_KEYS.session, session), [session])
  useEffect(() => writeJSON(STORAGE_KEYS.profile, profile), [profile])
  useEffect(() => writeJSON(STORAGE_KEYS.payslips, payslips), [payslips])

  const login = ({ email, companyName }) => {
    setSession({ email, companyName, loggedInAt: new Date().toISOString() })
  }

  const logout = () => setSession(null)

  const updateProfile = (updates) => setProfile((prev) => ({ ...prev, ...updates }))

  const addPayslip = (payslip) => {
    const withId = { ...payslip, id: `PS-${Date.now()}`, generatedAt: new Date().toISOString(), status: 'Paid' }
    setPayslips((prev) => [withId, ...prev])
    return withId
  }

  const value = {
    session,
    isAuthenticated: Boolean(session),
    login,
    logout,
    profile,
    updateProfile,
    payslips,
    addPayslip,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
