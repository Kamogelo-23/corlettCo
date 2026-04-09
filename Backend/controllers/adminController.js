const db = require('../config/db');
const sendServerError = require('../utils/sendServerError');

exports.getAllUsers = async (req, res) => {
  try {
    const [users] = await db.query('SELECT id, name, email, created_at FROM users');
    res.json(users);
  } catch (err) {
    return sendServerError(res, 'AdminController', 'getAllUsers failed', err);
  }
};

exports.getAllOrders = async (req, res) => {
  try {
    const [orders] = await db.query('SELECT * FROM orders');
    res.json(orders);
  } catch (err) {
    return sendServerError(res, 'AdminController', 'getAllOrders failed', err);
  }
};
