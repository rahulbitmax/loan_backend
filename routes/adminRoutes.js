const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { validateAdminSignup, validateAdminLogin } = require('../middleware/validation');
const { authenticateToken } = require('../middleware/auth');

// Public routes
router.post('/signup', validateAdminSignup, adminController.adminSignup);
router.post('/login', validateAdminLogin, adminController.adminLogin);

// Protected routes
router.get('/profile', authenticateToken, adminController.getAdminProfile);
router.put('/change-password', authenticateToken, adminController.changePassword);

module.exports = router;
