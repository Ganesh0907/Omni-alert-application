// src/routes/organization.js
const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/authMiddleware');
const {
  createOrganization,
  getOrganizations,
  getOrganizationById,
  updateOrganization,
  deleteOrganization
} = require('../controllers/organizationController');

// Protected routes
router.post('/', authenticate, createOrganization);
router.get('/', authenticate, getOrganizations);
router.get('/:id', authenticate, getOrganizationById);
router.put('/:id', authenticate, updateOrganization);
router.delete('/:id', authenticate, deleteOrganization);

module.exports = router;
