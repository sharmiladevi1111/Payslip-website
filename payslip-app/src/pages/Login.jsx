import { useState } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import './Auth.css'

export default function Login() {
  const { login } = useApp()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ email: '', companyName: '', password: '' })
  const [errors, setErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)

  const update = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }))

  const validate = () => {
    const next = {}
    if (!form.email.trim()) next.email = 'Enter your email'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email address'
    if (!form.companyName.trim()) next.companyName = 'Enter your company name'
    if (!form.password.trim()) next.password = 'Enter your password'
    else if (form.password.length < 4) next.password = 'Password must be at least 4 characters'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    login({ email: form.email.trim(), companyName: form.companyName.trim() })
    const redirectTo = location.state?.from || '/dashboard'
    navigate(redirectTo, { replace: true })
  }

  return (
    <div className="auth-page">
      <div className="container">
        <h1 className="auth-title">Employee Log In</h1>

        <form className="card auth-card" onSubmit={handleSubmit} noValidate>
          <div className="grid-2">
            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                placeholder="Enter Your Email"
                value={form.email}
                onChange={update('email')}
                aria-invalid={Boolean(errors.email)}
              />
              {errors.email && <p className="field-error">{errors.email}</p>}
            </div>

            <div className="field">
              <label htmlFor="companyName">Company Name</label>
              <input
                id="companyName"
                type="text"
                placeholder="Enter Your Company name"
                value={form.companyName}
                onChange={update('companyName')}
                aria-invalid={Boolean(errors.companyName)}
              />
              {errors.companyName && <p className="field-error">{errors.companyName}</p>}
            </div>
          </div>

          <div className="field auth-card__password">
            <label htmlFor="password">Password</label>
            <div className="password-input">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter Your Password"
                value={form.password}
                onChange={update('password')}
                aria-invalid={Boolean(errors.password)}
              />
              <button
                type="button"
                className="password-input__toggle"
                onClick={() => setShowPassword((v) => !v)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            {errors.password && <p className="field-error">{errors.password}</p>}
          </div>

          <a href="#forgot" className="auth-forgot">Forgot password?</a>

          <button type="submit" className="btn btn-primary btn-block auth-submit">Log In</button>

          <p className="auth-hint">
            This is a front-end demo — any email, company name, and a password of 4+ characters will sign you in.
          </p>
        </form>
      </div>
    </div>
  )
}
