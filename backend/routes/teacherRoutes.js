const express = require('express');
const router = express.Router();
const {
  getClassStudents,
  createHomework,
  markAttendance,
  uploadResult,
} = require('../controllers/teacherController');
const { protect, authorize } = require('../middleware/authMiddleware');

// All teacher routes are protected and restricted to teachers
router.use(protect);
router.use(authorize('teacher'));

router.get('/classes/:classId/students', getClassStudents);
router.post('/homework', createHomework);
router.post('/attendance', markAttendance);
router.post('/results', uploadResult);

module.exports = router;
