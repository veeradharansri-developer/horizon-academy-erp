const express = require('express');
const router = express.Router();
const {
  getAdminStats,
  getTeacherStats,
  getStudentStats,
  getParentStats,
} = require('../controllers/dashboardController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/admin', protect, authorize('admin'), getAdminStats);
router.get('/teacher', protect, authorize('teacher'), getTeacherStats);
router.get('/student', protect, authorize('student'), getStudentStats);
router.get('/parent', protect, authorize('parent'), getParentStats);

module.exports = router;
