const express = require('express');
const router = express.Router();
const { addToCart, getCart, removeFromCart, updateCart } = require('../controllers/cartController');
const { authenticate } = require('../middleware/authMiddleware');

router.post('/add', authenticate, addToCart);
router.get('/', authenticate, getCart);
router.delete('/remove', authenticate, removeFromCart);
router.put('/update', authenticate, updateCart);

module.exports = router;
