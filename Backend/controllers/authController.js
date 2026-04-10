const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const sendServerError = require('../utils/sendServerError');

exports.register = async (req, res) => {
  const name = req.body.name?.trim();
  const email = req.body.email?.trim();
  const phoneNumber = req.body.phoneNumber?.trim() || req.body.phone_number?.trim();
  const pin = (req.body.pin ?? req.body.password ?? '').trim();
  const confirmPin = (req.body.confirmPin ?? '').trim();

  if (!name || !email || !phoneNumber || !pin || !confirmPin) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  if (pin !== confirmPin) {
    return res.status(400).json({ message: 'PINs do not match' });
  }

  try {
    const [user] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    if (user.length) return res.status(400).json({ message: 'User already exists' });
    const hashed = await bcrypt.hash(pin, 10);
    await db.query('INSERT INTO users (name, email, phone_number, password) VALUES (?, ?, ?, ?)', [name, email, phoneNumber, hashed]);
    res.status(201).json({ message: 'User registered' });
  } catch (err) {
    return sendServerError(res, 'AuthController', 'register failed', err);
  }
};

exports.login = async (req, res) => {
  const email = req.body.email?.trim();
  const pin = (req.body.pin ?? req.body.password ?? '').trim();

  if (!email || !pin) return res.status(400).json({ message: 'All fields required' });
  try {
    const [user] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    if (!user.length) return res.status(400).json({ message: 'Invalid credentials' });
    const valid = await bcrypt.compare(pin, user[0].password);
    if (!valid) return res.status(400).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ id: user[0].id, isAdmin: !!user[0].is_admin }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token });
  } catch (err) {
    return sendServerError(res, 'AuthController', 'login failed', err);
  }
};

exports.getProfile = async (req, res) => {
  try {
    const [user] = await db.query('SELECT id, name, email, phone_number, created_at FROM users WHERE id = ?', [req.user.id]);
    if (!user.length) return res.status(404).json({ message: 'User not found' });
    res.json(user[0]);
  } catch (err) {
    return sendServerError(res, 'AuthController', 'getProfile failed', err);
  }
};
