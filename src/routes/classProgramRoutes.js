// backend/src/routes/classProgramRoutes.js

const express = require('express');
const router = express.Router();
const classProgramController = require('../controllers/classProgramController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Public endpoint untuk Home Profile, Footer, dan Form Pendaftaran
router.get('/', classProgramController.getPublicClasses);

// Protected Admin endpoints
router.get('/admin', protect, authorize('admin', 'superadmin'), classProgramController.getAdminClasses);
router.post('/', protect, authorize('admin', 'superadmin'), classProgramController.createClass);
router.put('/:id', protect, authorize('admin', 'superadmin'), classProgramController.updateClass);
router.patch('/:id/toggle', protect, authorize('admin', 'superadmin'), classProgramController.toggleClassField);
router.patch('/:id/categories/:categoryId/toggle', protect, authorize('admin', 'superadmin'), classProgramController.toggleCategory);
router.delete('/:id', protect, authorize('admin', 'superadmin'), classProgramController.deleteClass);

module.exports = router;
