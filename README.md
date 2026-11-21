# Finora — Personal Finance Tracker (MERN)

A full-stack personal budget and expense tracker built with MongoDB, Express, React, Node.js, JWT authentication, Recharts, Tailwind CSS, and jsPDF reports.

## Features
- Email/password registration and login (bcrypt password hashing, JWT auth)
- User-specific expenses, income, and budget categories
- Dashboard with income, expense, remaining balance, savings rate
- Charts for category breakdown, daily trend, and budget vs actual
- Identifies highest-spending categories and budget overruns
- Searchable/filterable transaction history; add/delete transactions
- Monthly reports with polished downloadable PDF and CSV export
- Responsive UI with Finora branding and footer: “developed by Jahid Hasan Shawon”

## Requirements
- Node.js 18+
- MongoDB local instance or MongoDB Atlas connection string

## Setup
1. Create `server/.env` from `server/.env.example` and set `MONGO_URI` and a long random `JWT_SECRET`.
2. Install dependencies from the project root:
   ```bash
   npm install
   npm run install:all
   ```
3. Start both apps:
   ```bash
   npm run dev
   ```
4. Open http://localhost:5173 and register an account.

The API runs at http://localhost:5000. The React dev server proxies `/api` to it.

## Important notes
- The app starts with an empty account; after registration, add your income and transactions.
- Use expense transactions for money actually spent. Savings can be recorded as a transfer/category if you want to include it in your allocation view.
- This is a starter project, not a deployed service. Before production, add HTTPS, rate limiting, email verification/password reset, secure cookie-based token storage or refresh tokens, and backups.
