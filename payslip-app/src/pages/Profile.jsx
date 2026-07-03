import { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import './Profile.css'

export default function Profile() {
  const { profile, updateProfile } = useApp()
  const [form, setForm] = useState(profile)
  const [toast, setToast] = useState('')

  const update = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }))

  const initials = form.employeeName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  const handleSubmit = (e) => {
    e.preventDefault()
    updateProfile(form)
    setToast('Profile updated successfully!')
    setTimeout(() => setToast(''), 2400)
  }

  return (
    <div className="container profile-page">
      <h1>Profile</h1>

      <form className="card profile-card" onSubmit={handleSubmit}>
        <div className="profile-card__header">
          <span className="profile-card__avatar">{initials}</span>
          <div>
            <p className="profile-card__name">{form.employeeName}</p>
            <p className="profile-card__role">{form.designation}</p>
          </div>
        </div>

        <div className="profile-card__body">
          <div className="grid-2">
            <div className="field">
              <label htmlFor="employeeName">Employee Name</label>
              <input id="employeeName" value={form.employeeName} onChange={update('employeeName')} />
            </div>
            <div className="field">
              <label htmlFor="employeeId">Employee ID</label>
              <input id="employeeId" value={form.employeeId} onChange={update('employeeId')} />
            </div>
          </div>

          <div className="grid-2">
            <div className="field">
              <label htmlFor="designation">Designation</label>
              <input id="designation" value={form.designation} onChange={update('designation')} />
            </div>
            <div className="field">
              <label htmlFor="department">Department</label>
              <input id="department" value={form.department} onChange={update('department')} />
            </div>
          </div>

          <div className="grid-2">
            <div className="field">
              <label htmlFor="phone">Phone Number</label>
              <input id="phone" value={form.phone} onChange={update('phone')} />
            </div>
            <div className="field">
              <label htmlFor="email">Email Id</label>
              <input id="email" type="email" value={form.email} onChange={update('email')} />
            </div>
          </div>

          <button type="submit" className="btn btn-primary">Update Profile</button>
        </div>
      </form>

      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}
