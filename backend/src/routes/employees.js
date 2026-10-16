const express = require('express');
const { getPool } = require('../db');

const router = express.Router();

const DEPARTMENTS = ['IT', 'HR', 'Finance', 'Marketing', 'Operations', 'Sales'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[0-9\s\-()]{7,20}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function validate(body) {
  const errors = {};
  const name = (body.name || '').trim();
  const email = (body.email || '').trim();
  const phone = (body.phone || '').trim();
  const department = (body.department || '').trim();
  const position = (body.position || '').trim();
  const joining_date = (body.joining_date || '').trim();

  if (!name) errors.name = 'Employee name is required.';
  else if (name.length > 100) errors.name = 'Name must be 100 characters or fewer.';

  if (!email) errors.email = 'Email address is required.';
  else if (!EMAIL_RE.test(email)) errors.email = 'Enter a valid email address.';

  if (!phone) errors.phone = 'Phone number is required.';
  else if (!PHONE_RE.test(phone)) errors.phone = 'Enter a valid phone number (7-20 digits).';

  if (!department) errors.department = 'Select a department.';
  else if (!DEPARTMENTS.includes(department)) errors.department = 'Select a valid department.';

  if (!position) errors.position = 'Job position is required.';

  if (!joining_date) errors.joining_date = 'Joining date is required.';
  else if (!DATE_RE.test(joining_date) || Number.isNaN(Date.parse(joining_date))) errors.joining_date = 'Enter a valid date.';

  return { errors, values: { name, email, phone, department, position, joining_date } };
}

const wrap = (fn) => (req, res, next) => fn(req, res, next).catch(next);

// GET /api/departments (helper for the dropdown)
router.get('/departments', (req, res) => res.json(DEPARTMENTS));

// POST /api/employees
router.post('/employees', wrap(async (req, res) => {
  const { errors, values } = validate(req.body);
  if (Object.keys(errors).length) return res.status(400).json({ message: 'Validation failed.', errors });

  try {
    const [result] = await getPool().query(
      'INSERT INTO employees (name, email, phone, department, position, joining_date) VALUES (?, ?, ?, ?, ?, ?)',
      [values.name, values.email, values.phone, values.department, values.position, values.joining_date]
    );
    const [rows] = await getPool().query('SELECT * FROM employees WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'Email already exists.', errors: { email: 'An employee with this email already exists.' } });
    }
    throw err;
  }
}));

// GET /api/employees?search=&department=&sortBy=&order=&page=&limit=
router.get('/employees', wrap(async (req, res) => {
  const search = (req.query.search || '').trim();
  const department = (req.query.department || '').trim();
  const sortBy = req.query.sortBy === 'joining_date' ? 'joining_date' : 'name';
  const order = String(req.query.order).toLowerCase() === 'desc' ? 'DESC' : 'ASC';
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), 100);

  const where = [];
  const params = [];
  if (search) { where.push('name LIKE ?'); params.push(`%${search}%`); }
  if (department) { where.push('department = ?'); params.push(department); }
  const clause = where.length ? `WHERE ${where.join(' AND ')}` : '';

  const [[{ total }]] = await getPool().query(`SELECT COUNT(*) AS total FROM employees ${clause}`, params);
  const [rows] = await getPool().query(
    `SELECT * FROM employees ${clause} ORDER BY ${sortBy} ${order}, id ASC LIMIT ? OFFSET ?`,
    [...params, limit, (page - 1) * limit]
  );

  res.json({ data: rows, total, page, limit, totalPages: Math.max(Math.ceil(total / limit), 1) });
}));

// GET /api/employees/:id
router.get('/employees/:id', wrap(async (req, res) => {
  const [rows] = await getPool().query('SELECT * FROM employees WHERE id = ?', [req.params.id]);
  if (!rows.length) return res.status(404).json({ message: 'Employee not found.' });
  res.json(rows[0]);
}));

// PUT /api/employees/:id
router.put('/employees/:id', wrap(async (req, res) => {
  const { errors, values } = validate(req.body);
  if (Object.keys(errors).length) return res.status(400).json({ message: 'Validation failed.', errors });

  try {
    const [result] = await getPool().query(
      'UPDATE employees SET name=?, email=?, phone=?, department=?, position=?, joining_date=? WHERE id=?',
      [values.name, values.email, values.phone, values.department, values.position, values.joining_date, req.params.id]
    );
    if (!result.affectedRows) return res.status(404).json({ message: 'Employee not found.' });
    const [rows] = await getPool().query('SELECT * FROM employees WHERE id = ?', [req.params.id]);
    res.json(rows[0]);
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'Email already exists.', errors: { email: 'Another employee already uses this email.' } });
    }
    throw err;
  }
}));

// DELETE /api/employees/:id
router.delete('/employees/:id', wrap(async (req, res) => {
  const [result] = await getPool().query('DELETE FROM employees WHERE id = ?', [req.params.id]);
  if (!result.affectedRows) return res.status(404).json({ message: 'Employee not found.' });
  res.json({ message: 'Employee deleted.' });
}));

// GET /api/dashboard (summary numbers for the dashboard page)
router.get('/dashboard', wrap(async (req, res) => {
  const pool = getPool();
  const [[{ total }]] = await pool.query('SELECT COUNT(*) AS total FROM employees');
  const [[{ thisMonth }]] = await pool.query(
    "SELECT COUNT(*) AS thisMonth FROM employees WHERE joining_date >= DATE_FORMAT(CURDATE(), '%Y-%m-01')"
  );
  const [byDepartment] = await pool.query(
    'SELECT department, COUNT(*) AS count FROM employees GROUP BY department ORDER BY count DESC, department ASC'
  );
  const [recent] = await pool.query(
    'SELECT id, name, department, position, joining_date FROM employees ORDER BY joining_date DESC, id DESC LIMIT 5'
  );
  res.json({ total, thisMonth, departments: byDepartment.length, byDepartment, recent });
}));

module.exports = router;
