const db = require('../config/db');
const sendServerError = require('../utils/sendServerError');

exports.addToCart = async (req, res) => {
  const { product_id, quantity } = req.body;
  try {
    await db.query('INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE quantity = quantity + ?', [req.user.id, product_id, quantity, quantity]);
    res.json({ message: 'Added to cart' });
  } catch (err) {
    return sendServerError(res, 'CartController', 'addToCart failed', err);
  }
};

exports.getCart = async (req, res) => {
  try {
    const [items] = await db.query('SELECT c.id, p.name, p.price, p.image, c.quantity FROM cart c JOIN products p ON c.product_id = p.id WHERE c.user_id = ?', [req.user.id]);
    res.json(items);
  } catch (err) {
    return sendServerError(res, 'CartController', 'getCart failed', err);
  }
};

exports.removeFromCart = async (req, res) => {
  const { product_id } = req.body;
  try {
    await db.query('DELETE FROM cart WHERE user_id = ? AND product_id = ?', [req.user.id, product_id]);
    res.json({ message: 'Removed from cart' });
  } catch (err) {
    return sendServerError(res, 'CartController', 'removeFromCart failed', err);
  }
};

exports.updateCart = async (req, res) => {
  const { product_id, quantity } = req.body;
  try {
    await db.query('UPDATE cart SET quantity = ? WHERE user_id = ? AND product_id = ?', [quantity, req.user.id, product_id]);
    res.json({ message: 'Cart updated' });
  } catch (err) {
    return sendServerError(res, 'CartController', 'updateCart failed', err);
  }
};
