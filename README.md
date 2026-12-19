# MoneyWise — Small Savings. Big Dreams.

A smart pocket-money and savings tracker for students, built for the IAIB 2026 competition.

## Problem statement
Many students receive pocket money but have no simple way to see where it goes or to save towards a goal. MoneyWise turns everyday records of money in and money out into balances, budgets, savings goals and plain-language advice.

## Features
- Add, edit and delete income and expenses with full validation (no blanks, amount above ₹0, no invalid or future dates); newest first; saved in the browser
- Search and filters: description, category, income/expense, date range, Today / Last 7 Days / This Month / All Time
- Dashboard with balance, income, spending, goal progress, charts and smart insights
- Savings goal with target, date, days remaining and animated progress (uses available balance, never below ₹0)
- Smart alerts: daily savings recommendation (rounded up), top spending category %, weekly changes, deadlines
- Monthly budget planner (overall and per category, 80% and over-budget warnings)
- Savings challenges (7, 15, 30 days) with 25/50/75/100% milestones
- Weekly, monthly and yearly reports with charts
- Rule-based Smart Money Coach and notifications (no external API)
- Settings: light/dark/system theme, clear fictional sample data, erase all data

## Technologies
React 18, Vite, Tailwind CSS 3, Recharts, lucide-react, browser localStorage. No backend, login or API keys.

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview
```

## Deploy on Vercel
1. Push this folder to a GitHub repository.
2. On vercel.com choose **Add New → Project** and import the repository.
3. Vercel detects Vite automatically (build command `npm run build`, output directory `dist`). Click **Deploy**.

## Project structure
```
index.html            page shell
src/main.jsx          app entry
src/App.jsx           layout, navigation, state and calculations
src/utils.js          helpers, storage hook, goal maths, alerts, validators
src/index.css         design tokens (light/dark) and component styles
src/components/       ui.jsx, TxForm.jsx, Goal.jsx
src/pages/            BudgetPage.jsx, Reports.jsx
```

## How it works
- Balance = total income − total expenses
- Category % = category expenses ÷ total expenses × 100
- Remaining savings = max(0, target − available balance)
- Daily savings = remaining ÷ days remaining, rounded up to the next rupee

Every screen is calculated from the saved transactions, so editing or deleting one updates everything at once. Corrupted saved data is ignored and defaults are used.

## Screenshots
Add your screenshots to a `screenshots/` folder and list them here before submitting.

## AI tools used
Claude (Anthropic) was used to design and write the application code and this README.

## Libraries
React, ReactDOM, Vite, @vitejs/plugin-react, Tailwind CSS, PostCSS, Autoprefixer, Recharts, lucide-react, Inter font (Google Fonts).

All sample data is fictional. No personal data is collected or sent anywhere.
