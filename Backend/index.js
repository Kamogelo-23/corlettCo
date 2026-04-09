require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// Import routes
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const cartRoutes = require('./routes/cart');
const orderRoutes = require('./routes/orders');
const adminRoutes = require('./routes/admin');

const paystackRoutes = require('./routes/paystack');
const inventoryRoutes = require('./routes/inventory');
const db = require('./config/db');

app.get('/api/health', async (req, res) => {
	try {
		await db.query('SELECT 1');
		return res.json({ status: 'ok', db: 'connected' });
	} catch (err) {
		const details = {
			name: err && err.name ? err.name : 'Error',
			message: err && err.message ? err.message : 'Unknown error',
			code: err && err.code ? err.code : null,
			errno: err && typeof err.errno !== 'undefined' ? err.errno : null,
			sqlState: err && err.sqlState ? err.sqlState : null,
			sqlMessage: err && err.sqlMessage ? err.sqlMessage : null,
			stack: err && err.stack ? err.stack : null
		};

		console.error('[Health] DB check failed:', details);
		if (process.env.NODE_ENV !== 'production') {
			return res.status(500).json({ status: 'error', db: 'disconnected', error: details });
		}
		return res.status(500).json({ status: 'error', db: 'disconnected' });
	}
});

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/paystack', paystackRoutes);
app.use('/api/inventory', inventoryRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
