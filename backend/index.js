const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql2/promise');

const app = express();
app.use(bodyParser.json());

const {
  DB_HOST = 'db',
  DB_PORT = 3306,
  DB_USER = 'myuser',
  DB_PASS = 'change_me_user_pass',
  DB_NAME = 'mydb',
} = process.env;

let pool;

async function initDbPool(retries = 10, delayMs = 3000) {
  for (let i = 0; i < retries; i++) {
    try {
      pool = mysql.createPool({
        host: DB_HOST,
        port: DB_PORT,
        user: DB_USER,
        password: DB_PASS,
        database: DB_NAME,
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0,
      });

      // test a connection
      const conn = await pool.getConnection();
      await conn.query('SELECT 1');
      conn.release();
      console.log('Connected to MySQL');
      return;
    } catch (err) {
      console.warn(`MySQL connection attempt ${i + 1} failed. Retrying in ${delayMs}ms...`, err.message);
      await new Promise(r => setTimeout(r, delayMs));
    }
  }
  throw new Error('Unable to connect to MySQL after multiple attempts');
}

app.get('/health', (req, res) => res.json({ status: 'ok' }));

// list users
app.get('/users', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT id, name, email, created_at FROM users ORDER BY id ASC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'db error' });
  }
});

// add a user
app.post('/users', async (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) return res.status(400).json({ error: 'name and email required' });
  try {
    const [result] = await pool.execute('INSERT INTO users (name, email) VALUES (?, ?)', [name, email]);
    res.status(201).json({ id: result.insertId, name, email });
  } catch (err) {
    console.error(err);
    if (err.code === 'ER_DUP_ENTRY') {
      res.status(409).json({ error: 'email already exists' });
    } else {
      res.status(500).json({ error: 'db error' });
    }
  }
});

// default route to show API info
app.get('/', (req, res) => {
  res.send(`<h2>Express API</h2>
  <ul>
    <li>GET /health</li>
    <li>GET /users</li>
    <li>POST /users {"name":"Name","email":"email@example.com"}</li>
  </ul>`);
});

const PORT = process.env.PORT || 3000;

initDbPool()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  })
  .catch(err => {
    console.error('Failed to initialize DB pool:', err);
    process.exit(1);
  });
