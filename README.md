
# Employee Management System

A full-stack web application designed to manage employee information efficiently. The system provides employee record management, search and filtering options, and an interactive dashboard with employee statistics.

<p align="center">
  <strong>React.js • Node.js • Express.js • MySQL</strong>
</p>

---

## Overview

The Employee Management System is a web-based application developed to simplify employee record management. It allows users to create, view, update, and delete employee information through a clean and responsive user interface.

The application follows a client-server architecture, using React.js for the frontend, Node.js and Express.js for the backend REST API, and MySQL for data storage.

## Features

### Employee Management
- Add new employee records.
- View all employee information.
- Update existing employee details.
- Delete employee records with confirmation.
- Validate required fields and input formats.
- Prevent duplicate email addresses.

### Search, Filter & Sorting
- Search employees by name.
- Filter employees by department.
- Sort employees by name.
- Sort employees by joining date.
- Navigate employee records using pagination.

### Dashboard
- View the total number of employees.
- View the number of departments.
- Track employees who joined during the current month.
- View employee distribution by department.
- Display recently joined employees.

### User Interface
- Responsive layout for desktop and mobile screens.
- Employee forms with input validation.
- Confirmation dialog before deleting records.
- Success and error notification messages.
- Loading indicators and empty states.

---

## Technologies Used

| Category | Technologies |
|---|---|
| Frontend | React.js, React Router DOM |
| Backend | Node.js, Express.js |
| Database | MySQL |
| API | REST API |
| Build Tool | Vite |
| Database Driver | mysql2 |
| Other Tools | npm, Git, GitHub |

---

## Project Architecture

The application consists of two main parts:

**Frontend**
- Built with React.js.
- Uses React Router DOM for navigation.
- Communicates with the backend through REST API requests.
- Uses Vite as the development server and build tool.

**Backend**
- Built with Node.js and Express.js.
- Provides REST API endpoints for employee operations.
- Uses MySQL to store and retrieve employee information.
- Handles input validation and database operations.

---

## Project Structure

```text
Employee-Management-System/
│
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   │   └── employees.js
│   │   ├── db.js
│   │   └── server.js
│   │
│   ├── .env.example
│   ├── package.json
│   ├── package-lock.json
│   └── schema.sql
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ConfirmModal.jsx
│   │   │   ├── Icon.jsx
│   │   │   └── Toast.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── EmployeeForm.jsx
│   │   │   └── EmployeeList.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── api.js
│   │   ├── main.jsx
│   │   └── styles.css
│   │
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── package-lock.json
│
├── .gitignore
└── README.md
```

---

## Installation & Setup

Follow these steps to run the project locally.

### Prerequisites

Make sure you have installed:

- Node.js (version 18 or later)
- npm
- MySQL Server (MySQL 8 or compatible MariaDB)
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Amandi1221/Employee-Management-System.git
```

Navigate to the project directory:

```bash
cd Employee-Management-System
```

### 2. Backend Setup

Navigate to the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file by copying the example file.

**Windows PowerShell:**

```powershell
Copy-Item .env.example .env
```

**macOS / Linux:**

```bash
cp .env.example .env
```

Open the `.env` file and configure your MySQL connection details:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=employee_management
```

Replace `your_mysql_password` with your own MySQL password.

Start the backend server:

```bash
npm start
```

For development with automatic restart:

```bash
npm run dev
```

The backend API will run at:

```text
http://localhost:5000
```

**Database Setup:** On the first backend startup, the application automatically creates the database and the employees table if they do not already exist. Alternatively, you can execute `backend/schema.sql` manually using your MySQL client.

### 3. Frontend Setup

Open a second terminal and navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

The Vite development server forwards `/api` requests to the backend running on port `5000`.

---

## REST API Endpoints

The backend provides the following REST API endpoints:

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/employees` | Retrieve employee records |
| GET | `/api/employees/:id` | Retrieve a specific employee |
| POST | `/api/employees` | Create a new employee |
| PUT | `/api/employees/:id` | Update employee details |
| DELETE | `/api/employees/:id` | Delete an employee |
| GET | `/api/departments` | Retrieve available departments |
| GET | `/api/dashboard` | Retrieve dashboard statistics |

### Employee Data Fields

Each employee record contains:

- Employee ID
- Name
- Email Address
- Phone Number
- Department
- Job Position
- Joining Date

### Search, Filter & Pagination

The employee listing endpoint supports the following query parameters:

| Parameter | Purpose |
|---|---|
| `search` | Search by employee name |
| `department` | Filter by department |
| `sortBy` | Sort by name or joining date |
| `order` | Ascending or descending order |
| `page` | Select page number |
| `limit` | Number of records per page |

Example:

```text
/api/employees?search=John&department=IT&page=1&limit=8
```

---

## Database

The application uses MySQL as its relational database.

**Database Name:** `employee_management`

**Table:** `employees`

The employee table stores employee details, including name, email, phone number, department, position, and joining date.

The email field has a unique constraint to prevent duplicate employee email addresses.

---

## Error Handling & Validation

The application includes:

- Client-side form validation.
- Server-side input validation.
- Email format validation.
- Phone number format validation.
- Required-field validation.
- Duplicate email detection.
- Appropriate API error responses.
- User-friendly success and error notifications.

---

## Future Improvements

Potential enhancements for future versions:

- User authentication and role-based access control.
- Employee profile management.
- Advanced reporting and analytics.
- Export employee records to Excel or PDF.
- Improved dashboard visualizations.

---

## Author

**Amandi Chamathsara**

Software Engineer Intern | HNDIT Undergraduate

- GitHub: [Amandi1221](https://github.com/Amandi1221)
- LinkedIn: [Connect with me](https://www.linkedin.com/in/s-k-amandi-chamathsara-90490b331/)
- Portfolio: [Visit my Portfolio](https://amandi1221.github.io/Amandi1221/)

---

<p align="center">
  <strong>Developed as a Full-Stack Development Project</strong>
  <br />
  <em>Keep Learning • Keep Building • Keep Improving</em>
</p>
