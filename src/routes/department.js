// src/routes/department.js
const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/authMiddleware');

const {
  createDepartment,
  getDepartments,
  getDepartmentById,
  updateDepartment,
  deleteDepartment,
} = require('../controllers/departmentController');

router.post('/', authenticate, createDepartment);
router.get('/', authenticate, getDepartments);
router.get('/:id', authenticate, getDepartmentById);
router.put('/:id', authenticate, updateDepartment);
router.delete('/:id', authenticate, deleteDepartment);

module.exports = router;
