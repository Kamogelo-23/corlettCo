const db = require('../config/db');
const sendServerError = require('../utils/sendServerError');

exports.getProducts = async (req, res) => {
  const { category } = req.query;
  try {
    let sql = 'SELECT * FROM products';
    let params = [];
    if (category) {
      sql += ' WHERE category = ?';
      params.push(category);
    }
    const [products] = await db.query(sql, params);
    res.json(products);
  } catch (err) {
    return sendServerError(res, 'ProductController', 'getProducts failed', err);
  }
};

exports.getProductById = async (req, res) => {
  try {
    const [product] = await db.query('SELECT * FROM products WHERE id = ?', [req.params.id]);
    if (!product.length) return res.status(404).json({ message: 'Product not found' });
    res.json(product[0]);
  } catch (err) {
    return sendServerError(res, 'ProductController', 'getProductById failed', err);
  }
};

exports.addProduct = async (req, res) => {
  const { name, description, price, category, stock } = req.body;
  const image = req.file ? req.file.filename : null;
  try {
    await db.query('INSERT INTO products (name, description, price, image, category, stock) VALUES (?, ?, ?, ?, ?, ?)', [name, description, price, image, category, stock]);
    res.status(201).json({ message: 'Product added' });
  } catch (err) {
    return sendServerError(res, 'ProductController', 'addProduct failed', err);
  }
};

exports.updateProduct = async (req, res) => {
  const { name, description, price, category, stock } = req.body;
  const image = req.file ? req.file.filename : null;
  try {
    let sql = 'UPDATE products SET name=?, description=?, price=?, category=?, stock=?';
    let params = [name, description, price, category, stock];
    if (image) {
      sql += ', image=?';
      params.push(image);
    }
    sql += ' WHERE id=?';
    params.push(req.params.id);
    await db.query(sql, params);
    res.json({ message: 'Product updated' });
  } catch (err) {
    return sendServerError(res, 'ProductController', 'updateProduct failed', err);
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    await db.query('DELETE FROM products WHERE id = ?', [req.params.id]);
    res.json({ message: 'Product deleted' });
  } catch (err) {
    return sendServerError(res, 'ProductController', 'deleteProduct failed', err);
  }
};
