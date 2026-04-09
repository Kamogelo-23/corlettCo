const db = require('../config/db');
const sendServerError = require('../utils/sendServerError');

exports.getInventory = async (req, res) => {
  try {
    const [products] = await db.query('SELECT id, name, stock FROM products');
    res.json(products);
  } catch (err) {
    return sendServerError(res, 'InventoryController', 'getInventory failed', err);
  }
};

exports.updateStock = async (req, res) => {
  const { product_id, stock } = req.body;
  try {
    await db.query('UPDATE products SET stock = ? WHERE id = ?', [stock, product_id]);
    res.json({ message: 'Stock updated' });
  } catch (err) {
    return sendServerError(res, 'InventoryController', 'updateStock failed', err);
  }
};
