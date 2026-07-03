import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import GeneratePayslip from './pages/GeneratePayslip.jsx'
import PayslipPreview from './pages/PayslipPreview.jsx'
import PayslipHistory from './pages/PayslipHistory.jsx'
import Help from './pages/Help.jsx'
import Profile from './pages/Profile.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main className="page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/generate-payslip"
            element={
              <ProtectedRoute>
                <GeneratePayslip />
              </ProtectedRoute>
            }
          />
          <Route
            path="/payslip-preview"
            element={
              <ProtectedRoute>
                <PayslipPreview />
              </ProtectedRoute>
            }
          />
          <Route
            path="/payslip-history"
            element={
              <ProtectedRoute>
                <PayslipHistory />
              </ProtectedRoute>
            }
          />
          <Route path="/help" element={<Help />} />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
