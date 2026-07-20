import express from 'express';
import pool from '../config/database.js';

const router = express.Router();

// Login endpoint
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }

    // Query user from database
    const [users] = await pool.query(
      'SELECT * FROM users WHERE username = ?',
      [username]
    );

    if (users.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const user = users[0];

    // In production, use proper password hashing (bcrypt)
    // For now, this is a placeholder
    if (user.password_hash !== password) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Get user role
    const [roles] = await pool.query(
      'SELECT * FROM roles WHERE id = ?',
      [user.role_id]
    );

    // Fetch resident profile if available for this user
    let resident = null;
    if (roles[0].name === 'RESIDENT') {
      const [residentRows] = await pool.query(
        'SELECT * FROM residents WHERE email = ? LIMIT 1',
        [user.email]
      );
      resident = residentRows[0] || null;
    }

    // Log the login
    await pool.query(
      'UPDATE users SET last_login = NOW() WHERE id = ?',
      [user.id]
    );

    res.json({
      id: user.id,
      username: user.username,
      email: user.email,
      role: roles[0].name,
      resident,
      message: 'Login successful'
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// Register endpoint (basic)
router.post('/register', async (req, res) => {
  try {
    const {
      username,
      email,
      password,
      first_name,
      last_name,
      contact_number,
      barangay,
      date_of_birth,
      philhealth_id,
    } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ error: 'Username, email, and password are required' });
    }

    // Check if user exists
    const [existingUsers] = await pool.query(
      'SELECT id FROM users WHERE username = ? OR email = ?',
      [username, email]
    );

    if (existingUsers.length > 0) {
      return res.status(400).json({ error: 'User already exists' });
    }

    // Get RESIDENT role ID
    const [roles] = await pool.query(
      'SELECT id FROM roles WHERE name = ?',
      ['RESIDENT']
    );

    if (roles.length === 0) {
      return res.status(500).json({ error: 'Default role not found' });
    }

    // Create new user
    const [result] = await pool.query(
      `INSERT INTO users (username, email, password_hash, first_name, last_name, role_id)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [username, email, password, first_name, last_name, roles[0].id]
    );

    // Create resident profile for the new user
    const [residentResult] = await pool.query(
      `INSERT INTO residents
       (first_name, last_name, middle_name, date_of_birth, gender, contact_number, email, address, barangay, philhealth_id)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        first_name,
        last_name,
        '',
        date_of_birth || null,
        'Not specified',
        contact_number || null,
        email,
        'Not provided',
        barangay || 'Not provided',
        philhealth_id || null,
      ]
    );

    res.status(201).json({
      id: result.insertId,
      residentId: residentResult.insertId,
      message: 'Registration successful'
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Registration failed' });
  }
});

export default router;
