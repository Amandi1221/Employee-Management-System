# Employee Management System

A full stack CRUD application for managing employee records.

- **Frontend:** React (Vite) + React Router
- **Backend:** Node.js + Express.js (REST API)
- **Database:** MySQL

## Features

- Add, view, edit and delete employees
- Required-field and format validation (client and server)
- Duplicate email prevention (unique constraint, clear error message)
- Delete confirmation dialog, empty-state message, success/error toasts
- Responsive layout for desktop and mobile
- Dashboard with total employees, departments, new joiners this month, headcount by department and recent joiners
- **Bonus:** search by name, filter by department, pagination, sort by name or joining date

## Prerequisites

- Node.js 18 or newer
- MySQL 8 (or MariaDB 10.4+) running locally

## Setup

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env      # on Windows: copy .env.example .env
```

Open `.env` and set your MySQL credentials (at minimum `DB_PASSWORD`).

Start the API:

```bash
npm start                 # or: npm run dev  (auto-restart with nodemon)
```

On first start the server automatically creates the `employee_management` database and the `employees` table. If you prefer to do it manually, run `backend/schema.sql` in MySQL.

The API runs at **http://localhost:5000**.

### 2. Frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

The app runs at **http://localhost:5173**. Vite proxies `/api` requests to the backend, so no extra configuration is needed.

## REST API

| Method | Endpoint             | Description                                  |
|--------|----------------------|----------------------------------------------|
| POST   | `/api/employees`     | Add a new employee                           |
| GET    | `/api/employees`     | Retrieve employees (supports query params)   |
| GET    | `/api/employees/:id` | Retrieve one employee                        |
| PUT    | `/api/employees/:id` | Update an employee                           |
| DELETE | `/api/employees/:id` | Delete an employee                           |
| GET    | `/api/dashboard`     | Dashboard summary (counts, departments, recent joiners) |

`GET /api/employees` query params: `search`, `department`, `sortBy` (`name` or `joining_date`), `order` (`asc` or `desc`), `page`, `limit`.
Response: `{ data: [...], total, page, limit, totalPages }`.

Employee body (POST / PUT):

```json
{
  "name": "Nimal Perera",
  "email": "nimal@example.com",
  "phone": "077 123 4567",
  "department": "IT",
  "position": "Software Engineer",
  "joining_date": "2024-01-15"
}
```

Validation errors return `400` (or `409` for a duplicate email) with `{ "message": "...", "errors": { "field": "message" } }`.

## Project structure

```
employee-management-system/
├── backend/
│   ├── schema.sql
│   ├── .env.example
│   └── src/
│       ├── server.js
│       ├── db.js
│       └── routes/employees.js
└── frontend/
    ├── index.html
    ├── vite.config.js
    └── src/
        ├── main.jsx, App.jsx, api.js, styles.css
        ├── pages/Dashboard.jsx, EmployeeList.jsx, EmployeeForm.jsx
        └── components/ConfirmModal.jsx, Toast.jsx
```

## Troubleshooting

- **`ER_ACCESS_DENIED_ERROR`**: check `DB_USER` / `DB_PASSWORD` in `backend/.env`.
- **`ECONNREFUSED`**: MySQL is not running or `DB_HOST` / `DB_PORT` is wrong.
- **Port 5000 in use**: change `PORT` in `backend/.env` and the proxy target in `frontend/vite.config.js`.
