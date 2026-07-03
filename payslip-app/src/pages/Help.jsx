import { useState } from 'react'
import './Help.css'

const CONTACT_CARDS = [
  {
    title: 'Email Support',
    desc: 'Get help via email',
    value: 'support@paygen.com',
    href: 'mailto:support@paygen.com',
    icon: 'M2 5h20v14H2V5Zm2 2 8 6 8-6',
  },
  {
    title: 'Phone Support',
    desc: 'Talk to our team',
    value: '+91 90986 54649',
    href: 'tel:+919098654649',
    icon: 'M6.6 10.8c1.4 2.7 3.7 5 6.4 6.4l2.1-2.1c.3-.3.7-.4 1-.2 1.2.4 2.4.6 3.7.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.3 21 3 13.7 3 4.9c0-.6.4-1 1-1h3.7c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.7.1.4 0 .8-.2 1L6.6 10.8Z',
  },
  {
    title: 'Chat Support',
    desc: 'Message our team',
    value: 'Start Chat',
    href: '#chat',
    icon: 'M4 4h16v12H7l-3 3V4Z',
  },
]

const FAQS = [
  {
    q: 'How do I generate a payslip?',
    a: 'Enter the employee and salary details in the payslip form. Select the pay period and click the Generate Payslip button. Download or print the generated payslip instantly.',
  },
  {
    q: 'Can I edit a payslip after it has been generated?',
    a: 'Once a payslip is generated it is added to your history as a record. To make changes, generate a new payslip for the same pay period with the corrected figures.',
  },
  {
    q: 'What file format are downloaded payslips in?',
    a: 'Payslips download as PDF files, formatted for printing or sharing directly with employees.',
  },
  {
    q: 'Is my payroll data stored securely?',
    a: 'In this demo, payslips and profile details are stored locally in your browser. No data is sent to an external server.',
  },
  {
    q: 'How do I update my profile details?',
    a: 'Go to the Profile page from the account icon in the navigation bar, update your details, and click Update Profile.',
  },
  {
    q: 'Can I filter my payslip history?',
    a: 'Yes. On the Payslip History page you can search by name or employee ID and filter by month or year.',
  },
]

export default function Help() {
  const [openIndex, setOpenIndex] = useState(0)

  const toggle = (index) => setOpenIndex((prev) => (prev === index ? -1 : index))

  return (
    <div className="container help-page">
      <h1>Help &amp; Support</h1>
      <p className="help-page__subtitle">Find answers to common questions and get support</p>

      <div className="help-cards">
        {CONTACT_CARDS.map((c) => (
          <a className="card help-card" href={c.href} key={c.title}>
            <span className="help-card__icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d={c.icon} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <h3>{c.title}</h3>
            <p>{c.desc}</p>
            <span className="help-card__value">{c.value}</span>
          </a>
        ))}
      </div>

      <div className="card faq">
        <div className="faq__header">
          <span className="faq__marker" />
          <h2>Frequently Asked Questions</h2>
        </div>

        <div className="faq__list">
          {FAQS.map((item, index) => {
            const isOpen = openIndex === index
            return (
              <div className={`faq__item${isOpen ? ' is-open' : ''}`} key={item.q}>
                <button type="button" className="faq__question" onClick={() => toggle(index)} aria-expanded={isOpen}>
                  {item.q}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                {isOpen && <p className="faq__answer">{item.a}</p>}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
