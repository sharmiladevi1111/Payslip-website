# Pay Gen — Payslip Generator

A front-end payslip generator built with **React 19 + Vite**, matching the
provided prototype: landing page, employee login, dashboard, payslip
generator, payslip preview (PDF download + print), payslip history, help
center, and profile management.

This is a **front-end-only** app. There is no backend — all data (login
session, employee profile, generated payslips) is stored in the browser via
`localStorage`, so it keeps working after a refresh but is local to your
browser.

## Tech stack

- React 19 + Vite 8
- React Router 7 (client-side routing)
- jsPDF + html2canvas (payslip PDF export)
- Plain CSS with design tokens (no UI framework)

## Project structure

```
payslip-app/
├─ public/
│  └─ favicon.svg
├─ src/
│  ├─ assets/              # logo + hero illustration (SVG)
│  ├─ components/          # Navbar, Footer, ProtectedRoute
│  ├─ context/              AppContext.jsx  (auth/profile/payslips + localStorage)
│  ├─ pages/                Home, Login, Dashboard, GeneratePayslip,
│  │                        PayslipPreview, PayslipHistory, Help, Profile, NotFound
│  ├─ utils/payroll.js      shared formatting + calculation helpers
│  ├─ App.jsx                route definitions
│  ├─ main.jsx                app entry point
│  └─ index.css              global design tokens & base styles
├─ index.html
├─ package.json
├─ vite.config.js
└─ vercel.json               SPA rewrite rule for Vercel
```

## Getting started (VS Code / local)

1. Unzip the project and open the folder in VS Code.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the dev server:
   ```bash
   npm run dev
   ```
   Open the printed local URL (usually `http://localhost:5173`).
4. Build for production:
   ```bash
   npm run build
   ```
   Output goes to `dist/`.
5. Preview the production build locally:
   ```bash
   npm run preview
   ```

## Using the app

1. **Home** — landing page with features, how-it-works, and pricing.
2. **Login** — enter any email, company name, and a password of 4+
   characters (this is a front-end demo, so there's no real backend
   authentication).
3. **Dashboard** — payroll overview and recent payslips.
4. **Generate Payslip** — fill in employee + earnings + deductions, submit to
   calculate totals and land on the preview.
5. **Payslip Preview** — download as PDF, print, or jump to history. Every
   generated payslip is saved automatically.
6. **Payslip History** — search/filter by name, employee ID, month, or year;
   click the download icon on any row to reopen it in the preview.
7. **Profile** — update the employee details used to prefill new payslips.
8. **Help** — FAQ accordion and support contact cards.

## Deploying to Vercel

1. Push this project to a GitHub repository.
2. In Vercel, "Add New Project" → import the repo.
3. Framework preset: **Vite**. Build command: `npm run build`. Output
   directory: `dist`. (Vercel usually detects these automatically.)
4. Deploy. The included `vercel.json` makes sure client-side routes like
   `/dashboard` or `/payslip-history` work correctly on refresh/direct link.

## Notes

- Data is stored in `localStorage` under the keys `paygen_session`,
  `paygen_profile`, and `paygen_payslips`. Clearing your browser storage
  resets the app.
- To reset demo data quickly, open DevTools → Application → Local Storage →
  remove the `paygen_*` keys, or just use a private/incognito window.
