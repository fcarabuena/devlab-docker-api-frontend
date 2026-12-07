const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');

const app = express();
app.use(express.json());
// Payagan lang ang frontend mo (CORS)
app.use(cors({ origin: process.env.FRONTEND_URL || '*' }));

const db = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '',
  database: process.env.DB_NAME || 'capstone_db',
  // MySQL 8: OK ito sa private network ng Railway (encrypted via WireGuard)
  allowPublicKeyRetrieval: true,
});

app.get('/api/students', async (req, res) => {
  const [rows] = await db.query('SELECT id, name, course FROM students ORDER BY id DESC');
  res.json(rows);
});

app.post('/api/students', async (req, res) => {
  const { name, course } = req.body;
  if (!name || !course) return res.status(400).json({ error: 'name at course ay required' });
  const [result] = await db.execute('INSERT INTO students (name, course) VALUES (?, ?)', [name, course]);
  res.status(201).json({ id: result.insertId, name, course });
});

async function init() {
  await db.query(`CREATE TABLE IF NOT EXISTS students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    course VARCHAR(50) NOT NULL
  )`);
  const [[{ total }]] = await db.query('SELECT COUNT(*) AS total FROM students');
  if (total === 0) {
    await db.query("INSERT INTO students (name, course) VALUES ('Juan Dela Cruz','BSIT'),('Maria Santos','BSCS')");
  }
}

const port = process.env.PORT || 3000;
init()
  .then(() => app.listen(port, '0.0.0.0', () => console.log(`API running on port ${port}`)))
  .catch((err) => { console.error('DB init failed:', err.message); process.exit(1); });
