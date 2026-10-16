require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { initDb } = require('./db');
const employeeRoutes = require('./routes/employees');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api', employeeRoutes);

app.use('/api', (req, res) => res.status(404).json({ message: 'Route not found.' }));

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Something went wrong on the server.' });
});

initDb()
  .then(() => app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`)))
  .catch((err) => {
    console.error('Could not connect to MySQL:', err.message);
    console.error('Check the DB_* values in backend/.env and make sure MySQL is running.');
    process.exit(1);
  });
