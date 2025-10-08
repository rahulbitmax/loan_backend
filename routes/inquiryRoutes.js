const express = require('express');
const router = express.Router();
const inquiryController = require('../controllers/inquiryController');
const { validateCreateInquiry, validateUpdateStatus } = require('../middleware/validation');
const { authenticateToken } = require('../middleware/auth');

// Public routes
router.post('/', validateCreateInquiry, inquiryController.createInquiry);
router.get('/:id', inquiryController.getInquiryById);

// Protected routes (admin only)
router.get('/', authenticateToken, inquiryController.getAllInquiries);
router.put('/:id/status', authenticateToken, validateUpdateStatus, inquiryController.updateInquiryStatus);
router.get('/stats/overview', authenticateToken, inquiryController.getInquiryStats);

module.exports = router;
