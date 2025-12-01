// src/routes/colorCode.js
const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/authMiddleware');
const {
  createColorCode,
  getColorCodes,
  getColorCodeById,
  updateColorCode,
  deleteColorCode
} = require('../controllers/colorCodeController');

router.post('/', authenticate, createColorCode);
router.get('/', authenticate, getColorCodes);
router.get('/:id', authenticate, getColorCodeById);
router.put('/:id', authenticate, updateColorCode);
router.delete('/:id', authenticate, deleteColorCode);

module.exports = router;

