const express = require('express');
const router = express.Router();
const { initializeTransaction, verifyTransaction } = require('../controllers/paystackController');
const { authenticate } = require('../middleware/authMiddleware');

router.post('/initialize', authenticate, initializeTransaction);
router.post('/verify', authenticate, verifyTransaction);

module.exports = router;
