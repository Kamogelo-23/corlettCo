const express = require('express');
const router = express.Router();
const { getInventory, updateStock } = require('../controllers/inventoryController');
const { authenticate, isAdmin } = require('../middleware/authMiddleware');

router.get('/', authenticate, isAdmin, getInventory);
router.put('/update', authenticate, isAdmin, updateStock);

module.exports = router;
