const express = require('express');
const router = express.Router();
const { getAllUsers, getAllOrders } = require('../controllers/adminController');
const { authenticate, isAdmin } = require('../middleware/authMiddleware');

router.get('/users', authenticate, isAdmin, getAllUsers);
router.get('/orders', authenticate, isAdmin, getAllOrders);

module.exports = router;
