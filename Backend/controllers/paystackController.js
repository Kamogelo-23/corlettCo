const db = require('../config/db');

const normalizeOrderItems = (items = []) => {
  return items
    .map((item) => ({
      product_id: Number(item.product_id || item.id),
      quantity: Math.max(1, Number(item.quantity) || 1),
      price: Number(item.price) || 0
    }))
    .filter((item) => Number.isInteger(item.product_id) && item.product_id > 0 && item.price >= 0);
};

exports.initializeTransaction = async (req, res) => {
  const { items, email } = req.body;

  if (!email || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: 'Email and cart items are required' });
  }

  const amount = items.reduce((sum, item) => {
    const price = Number(item.price) || 0;
    const quantity = Number(item.quantity) || 0;
    return sum + price * quantity;
  }, 0);

  if (amount <= 0) {
    return res.status(400).json({ message: 'Invalid cart total' });
  }

  try {
    const response = await fetch('https://api.paystack.co/transaction/initialize', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email,
        amount: Math.round(amount * 100),
        callback_url: `${process.env.CLIENT_URL}/cart?payment=success`,
        metadata: {
          userId: req.user.id,
          items
        }
      })
    });

    const payload = await response.json();

    if (!response.ok || !payload.status) {
      return res.status(400).json({
        message: 'Paystack initialization failed',
        error: payload.message || 'Unknown error'
      });
    }

    return res.json({
      authorization_url: payload.data.authorization_url,
      access_code: payload.data.access_code,
      reference: payload.data.reference
    });
  } catch (error) {
    return res.status(500).json({ message: 'Payment service error', error: error.message });
  }
};

exports.verifyTransaction = async (req, res) => {
  const { reference } = req.body;

  if (!reference) {
    return res.status(400).json({ message: 'Transaction reference is required' });
  }

  try {
    const verifyResponse = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`
      }
    });

    const payload = await verifyResponse.json();

    if (!verifyResponse.ok || !payload.status) {
      return res.status(400).json({
        message: 'Paystack verification failed',
        error: payload.message || 'Unknown error'
      });
    }

    const transaction = payload.data;

    if (transaction.status !== 'success') {
      return res.status(400).json({ message: 'Transaction not successful' });
    }

    const metadata = transaction.metadata || {};
    const metadataUserId = Number(metadata.userId);

    if (!metadataUserId || metadataUserId !== req.user.id) {
      return res.status(403).json({ message: 'Transaction does not belong to this user' });
    }

    const [existingOrders] = await db.query('SELECT id FROM orders WHERE payment_reference = ? LIMIT 1', [reference]);
    if (existingOrders.length) {
      return res.json({
        message: 'Payment already processed',
        orderId: existingOrders[0].id,
        reference,
        alreadyProcessed: true
      });
    }

    const items = normalizeOrderItems(metadata.items);
    if (!items.length) {
      return res.status(400).json({ message: 'No valid items found in payment metadata' });
    }

    const totalPrice = (Number(transaction.amount) || 0) / 100;
    if (totalPrice <= 0) {
      return res.status(400).json({ message: 'Invalid paid amount' });
    }

    const [orderResult] = await db.query(
      'INSERT INTO orders (user_id, total_price, status, payment_reference, paid_at) VALUES (?, ?, ?, ?, NOW())',
      [req.user.id, totalPrice, 'paid', reference]
    );

    const orderId = orderResult.insertId;

    for (const item of items) {
      await db.query(
        'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
        [orderId, item.product_id, item.quantity, item.price]
      );
    }

    await db.query('DELETE FROM cart WHERE user_id = ?', [req.user.id]);

    return res.json({
      message: 'Payment verified and order created',
      orderId,
      reference,
      alreadyProcessed: false
    });
  } catch (error) {
    return res.status(500).json({ message: 'Payment verification error', error: error.message });
  }
};
