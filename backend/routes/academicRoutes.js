const express = require('express');
const router = express.Router();
const {
  getAnnouncements,
  createAnnouncement,
  getEvents,
  createEvent,
  submitAdmissionForm,
  getAdmissions,
  updateAdmissionStatus,
  createStudentProfile,
  createTeacherProfile,
  createClass,
  updateClass,
  submitInquiry,
  getInquiries,
  getTeachers,
  getStudents,
} = require('../controllers/academicController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Public routes
router.get('/announcements', getAnnouncements);
router.get('/events', getEvents);
router.get('/teachers', getTeachers);
router.post('/admissions/apply', submitAdmissionForm);

// Protected routes (Admin or Teacher)
router.post('/announcements/new', protect, authorize('admin', 'teacher'), createAnnouncement);

// Public and inquiry routes
router.post('/inquiries', submitInquiry);

// Protected routes (Admin only)
router.post('/events/new', protect, authorize('admin'), createEvent);
router.get('/admissions', protect, authorize('admin'), getAdmissions);
router.put('/admissions/:id', protect, authorize('admin'), updateAdmissionStatus);
router.post('/students', protect, authorize('admin'), createStudentProfile);
router.post('/teachers', protect, authorize('admin'), createTeacherProfile);
router.post('/classes', protect, authorize('admin'), createClass);
router.put('/classes/:id', protect, authorize('admin'), updateClass);
router.get('/students/all', protect, authorize('admin'), getStudents);
router.get('/inquiries', protect, authorize('admin', 'teacher'), getInquiries);

module.exports = router;
