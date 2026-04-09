const db = require('../config/db');
const sendServerError = require('../utils/sendServerError');

exports.createOrder = async (req, res) => {
  const { total_price, items } = req.body;
  try {
    const [orderResult] = await db.query('INSERT INTO orders (user_id, total_price, status) VALUES (?, ?, ?)', [req.user.id, total_price, 'pending']);
    const orderId = orderResult.insertId;
    for (const item of items) {
      await db.query('INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)', [orderId, item.product_id, item.quantity, item.price]);
    }
    await db.query('DELETE FROM cart WHERE user_id = ?', [req.user.id]);
    res.status(201).json({ message: 'Order placed', orderId });
  } catch (err) {
    return sendServerError(res, 'OrderController', 'createOrder failed', err);
  }
};

exports.getOrders = async (req, res) => {
  try {
    const [orders] = await db.query('SELECT * FROM orders WHERE user_id = ?', [req.user.id]);
    res.json(orders);
  } catch (err) {
    return sendServerError(res, 'OrderController', 'getOrders failed', err);
  }
};
