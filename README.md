https://frontend-phi-lac-0naw5zz2js.vercel.app/
https://mern-expense-tracker-kebh.onrender.com
# Spendly — Personal Expense Tracker

A polished MERN-stack expense tracker built with React + Vite, Express, Node.js and MongoDB.

## Features
- Create, view, edit and delete expense records.
- Filter records by category.
- Live spending summary and current-month total.
- Responsive dashboard layout.
- Server-side validation and useful API error responses.

> The supplied project guide mentions subscriptions in the project title/overview, but does not specify a subscription data model or subscription CRUD workflow. This implementation covers the detailed expense-tracking features in the guide.

## Requirements
- Node.js 18+
- MongoDB Atlas account (or local MongoDB)
- VS Code

## 1. Configure the backend
```bash
cd backend
npm install
```
Copy `.env.example` to `.env` and replace the MongoDB URI with your own connection string.

Run:
```bash
npm run dev
```
API: `http://localhost:5000`

Health check: `http://localhost:5000/api/health`

## 2. Configure the frontend
Open a second terminal:
```bash
cd frontend
npm install
```
Copy `.env.example` to `.env` (the default API URL works for local development).

Run:
```bash
npm run dev
```
Open the Vite URL shown in the terminal, usually `http://localhost:5173`.

## API
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/expenses` | List expenses |
| POST | `/api/expenses` | Create expense |
| PUT | `/api/expenses/:id` | Update expense |
| DELETE | `/api/expenses/:id` | Delete expense |

## Important
Never commit `.env` files or expose your MongoDB credentials. In MongoDB Atlas, allow your development IP address and create a database user before connecting.
