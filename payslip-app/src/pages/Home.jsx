import { Link } from 'react-router-dom'
import mainimg from '../assets/main.jpg'
import step1 from '../assets/steps/step-1-create-account.svg'
import step2 from '../assets/steps/step-2-set-salary.svg'
import step3 from '../assets/steps/step-3-employee-details.svg'
import step4 from '../assets/steps/step-4-generate-payslip.svg'
import step5 from '../assets/steps/step-5-download-share.svg'
import './Home.css'

const FEATURES = [
  {
    title: 'Auto Salary Calculation',
    desc: 'Automatically calculate salaries based on employee data.',
    icon: 'M4 4h16v4H4V4Zm0 6h16v10H4V10Zm3 3v4h4v-4H7Z',
  },
  {
    title: 'Tax & Deduction Breakdown',
    desc: 'Provide Detailed tax and deduction breakdowns',
    icon: 'M6 2h9l5 5v15H6V2Zm8 1.5V8h4.5L14 3.5ZM8 12h8v2H8v-2Zm0 4h8v2H8v-2Z',
  },
  {
    title: 'Download PDF Payslip',
    desc: 'Easily download payslips in pdf format.',
    icon: 'M6 2h8l4 4v16H6V2Zm7 1.5V7h3.5L13 3.5ZM8 15l4 4 4-4h-3v-5h-2v5H8Z',
  },
  {
    title: 'Secure Employee Login',
    desc: 'Ensure secure access with employee login.',
    icon: 'M12 1a5 5 0 0 1 5 5v3h1a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h1V6a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v3h6V6a3 3 0 0 0-3-3Z',
  },
]

const STEPS = [
  { n: 1, title: 'Create an Account', desc: 'Sign up for PayGenius and start managing your payroll efficiently.', img: step1 },
  { n: 2, title: 'Set Salary & Deductions', desc: 'Configure base salaries, allowances, and deductions for accurate calculations.', img: step2 },
  { n: 3, title: 'Add Employee Details', desc: 'Input employee information including personal details and employment terms.', img: step3 },
  { n: 4, title: 'Generate Payslip', desc: 'Generate payslips automatically with all necessary calculations.', img: step4 },
  { n: 5, title: 'Download & Share', desc: 'Download payslips in PDF format and share them securely with employees.', img: step5 },
]

const PLANS = [
  {
    name: 'Free Starter',
    price: '₹0',
    tone: 'plain',
    tagline: 'Best for individuals & small startups',
    features: ['Generate up to 5 payslips / month', 'Basic salary breakdown', 'PDF download', 'Email support'],
    cta: 'Go with Free',
  },
  {
    name: 'Starter plan',
    price: '₹499',
    tone: 'amber',
    tagline: 'Ideal for growing teams',
    features: ['Generate up to 50 payslips / month', 'Custom allowances & deductions', 'Tax summary (TDS, PF, ESI)'],
    cta: 'Choose Started',
  },
  {
    name: 'Pro plan',
    price: '₹999',
    tone: 'pink',
    tagline: 'For businesses & HR teams',
    features: ['Unlimited payslips', 'Multi-employee management', 'Company branding on payslips', 'Bulk PDF download'],
    cta: 'Go with Free',
  },
]

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__copy">
            <h1>Generate Professional Payslips in Seconds</h1>
            <p>
              Create, manage, and download employee payslips with accurate salary,
              deductions, and tax details.
            </p>
            <Link to="/login" className="btn btn-dark">Get Start</Link>
          </div>
          <div className="hero__art">
            <img src={mainimg} alt="Monitor displaying a generated payslip preview" />
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="features-panel">
          <h2 className="section__title center">Features</h2>
          <div className="features-grid">
            {FEATURES.map((f) => (
              <div className="feature-card" key={f.title}>
                <span className="feature-card__icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d={f.icon} /></svg>
                </span>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container section">
        <h2 className="section__title">How It Works</h2>
        <p className="section__subtitle">
          Learn how to streamline your payroll process with PayGenius in just a few simple steps.
        </p>
        <h3 className="steps__heading">Get Started in 5 Easy Steps</h3>
        <div className="steps-grid">
          {STEPS.map((s) => (
            <div className="step-card" key={s.n}>
              <img className="step-card__img" src={s.img} alt="" />
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container section">
        <h2 className="pricing__title">pricing</h2>
        <div className="pricing-grid">
          {PLANS.map((p) => (
            <div className={`plan-card plan-card--${p.tone}`} key={p.name}>
              <h3>{p.name}</h3>
              <p className="plan-card__price">{p.price}<span> / month</span></p>
              <p className="plan-card__tagline">{p.tagline}</p>
              <ul>
                {p.features.map((f) => <li key={f}>{f}</li>)}
              </ul>
              <Link to="/login" className={`btn plan-card__cta plan-card__cta--${p.tone}`}>{p.cta}</Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
