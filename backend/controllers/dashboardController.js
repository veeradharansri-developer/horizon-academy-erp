const mongoose = require('mongoose');
const User = require('../models/User');
const Student = require('../models/Student');
const Teacher = require('../models/Teacher');
const Parent = require('../models/Parent');
const Class = require('../models/Class');
const Subject = require('../models/Subject');
const Attendance = require('../models/Attendance');
const Homework = require('../models/Homework');
const Result = require('../models/Result');
const Announcement = require('../models/Announcement');
const Event = require('../models/Event');
const mockDb = require('../config/mockDb');

const getAdminStats = async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const studentCount = await Student.countDocuments();
      const teacherCount = await Teacher.countDocuments();
      const classCount = await Class.countDocuments();
      const parentCount = await Parent.countDocuments();

      const classes = await Class.find().populate('classTeacher', 'name');
      const classesWithStats = await Promise.all(
        classes.map(async (cls) => {
          const count = await Student.countDocuments({ class: cls._id });
          return {
            _id: cls._id,
            name: cls.name,
            section: cls.section,
            classTeacherName: cls.classTeacher ? cls.classTeacher.name : 'Not Assigned',
            studentCount: count,
          };
        })
      );

      const announcements = await Announcement.find().sort({ date: -1 }).limit(5);
      const events = await Event.find().sort({ date: -1 }).limit(5);

      const attendanceStats = [
        { name: 'Mon', attendance: 95 },
        { name: 'Tue', attendance: 92 },
        { name: 'Wed', attendance: 94 },
        { name: 'Thu', attendance: 89 },
        { name: 'Fri', attendance: 91 },
      ];

      return res.json({
        success: true,
        stats: {
          students: studentCount,
          teachers: teacherCount,
          classes: classCount,
          parents: parentCount,
        },
        classes: classesWithStats,
        announcements,
        events,
        chartData: attendanceStats,
      });
    } else {
      // Mock Stats
      const studentCount = mockDb.students.length;
      const teacherCount = mockDb.teachers.length;
      const classCount = mockDb.classes.length;
      const parentCount = mockDb.parents.length;

      const classesWithStats = mockDb.classes.map((cls) => {
        const teacher = mockDb.teachers.find((t) => t._id === cls.classTeacher);
        const count = mockDb.students.filter((s) => s.class === cls._id).length;
        return {
          _id: cls._id,
          name: cls.name,
          section: cls.section,
          classTeacherName: teacher ? teacher.name : 'Not Assigned',
          studentCount: count,
        };
      });

      const announcements = mockDb.announcements.slice().sort((a, b) => b.date - a.date).slice(0, 5);
      const events = mockDb.events.slice().sort((a, b) => b.date - a.date).slice(0, 5);

      const attendanceStats = [
        { name: 'Mon', attendance: 95 },
        { name: 'Tue', attendance: 92 },
        { name: 'Wed', attendance: 94 },
        { name: 'Thu', attendance: 89 },
        { name: 'Fri', attendance: 91 },
      ];

      return res.json({
        success: true,
        stats: {
          students: studentCount,
          teachers: teacherCount,
          classes: classCount,
          parents: parentCount,
        },
        classes: classesWithStats,
        announcements,
        events,
        chartData: attendanceStats,
      });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const getTeacherStats = async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const teacher = await Teacher.findOne({ user: req.user._id });
      if (!teacher) {
        return res.status(404).json({ success: false, message: 'Teacher profile not found' });
      }

      const subjects = await Subject.find({ teacher: teacher._id }).populate('class');
      const classIds = subjects.map((sub) => sub.class._id);
      const uniqueClasses = await Class.find({ _id: { $in: classIds } });
      const studentCount = await Student.countDocuments({ class: { $in: classIds } });
      const homework = await Homework.find({ createdBy: teacher._id }).populate('class subject').sort({ createdAt: -1 }).limit(5);
      const announcements = await Announcement.find({ targetAudience: { $in: ['all', 'teacher'] } }).sort({ date: -1 }).limit(5);

      return res.json({
        success: true,
        teacherProfile: teacher,
        stats: {
          classesCount: uniqueClasses.length,
          subjectsCount: subjects.length,
          studentsCount: studentCount,
          homeworkCount: await Homework.countDocuments({ createdBy: teacher._id }),
        },
        subjects,
        classes: uniqueClasses,
        homework,
        announcements,
      });
    } else {
      // Mock Teacher Stats
      const teacher = mockDb.teachers.find((t) => t.user === req.user._id);
      if (!teacher) {
        return res.status(404).json({ success: false, message: 'Teacher profile not found' });
      }

      const subjects = mockDb.subjects
        .filter((sub) => sub.teacher === teacher._id)
        .map((sub) => {
          const cls = mockDb.classes.find((c) => c._id === sub.class);
          return { ...sub, class: cls };
        });

      const classIds = subjects.map((sub) => sub.class._id);
      const uniqueClasses = mockDb.classes.filter((c) => classIds.includes(c._id));
      const studentCount = mockDb.students.filter((s) => classIds.includes(s.class)).length;
      const homework = mockDb.homework
        .filter((h) => h.createdBy === teacher._id)
        .map((h) => {
          const cls = mockDb.classes.find((c) => c._id === h.class);
          const sub = mockDb.subjects.find((s) => s._id === h.subject);
          return { ...h, class: cls, subject: sub };
        })
        .slice(0, 5);

      const announcements = mockDb.announcements
        .filter((ann) => ['all', 'teacher'].includes(ann.targetAudience))
        .sort((a, b) => b.date - a.date)
        .slice(0, 5);

      return res.json({
        success: true,
        teacherProfile: teacher,
        stats: {
          classesCount: uniqueClasses.length,
          subjectsCount: subjects.length,
          studentsCount: studentCount,
          homeworkCount: mockDb.homework.filter((h) => h.createdBy === teacher._id).length,
        },
        subjects,
        classes: uniqueClasses,
        homework,
        announcements,
      });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const getStudentStats = async (req, res) => {
  try {
    const timetable = [
      { day: 'Monday', periods: ['Maths', 'English', 'Science', 'History', 'Sports'] },
      { day: 'Tuesday', periods: ['Science', 'Geography', 'Maths', 'Computer Science', 'Art'] },
      { day: 'Wednesday', periods: ['English', 'Maths', 'Civics', 'Hindi', 'Library'] },
      { day: 'Thursday', periods: ['Computer Science', 'Science', 'Maths', 'English', 'Geography'] },
      { day: 'Friday', periods: ['History', 'Science', 'Hindi', 'Maths', 'Sports'] },
    ];

    if (mongoose.connection.readyState === 1) {
      const student = await Student.findOne({ user: req.user._id }).populate('class parent');
      if (!student) {
        return res.status(404).json({ success: false, message: 'Student profile not found' });
      }

      const subjects = await Subject.find({ class: student.class._id }).populate('teacher', 'name');
      const attendanceRecords = await Attendance.find({ student: student._id }).sort({ date: -1 });
      const totalDays = attendanceRecords.length;
      const presentDays = attendanceRecords.filter((att) => att.status === 'Present').length;
      const attendancePercentage = totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 100;
      const homework = await Homework.find({ class: student.class._id }).populate('subject createdBy').sort({ dueDate: 1 });
      const results = await Result.find({ student: student._id }).populate('subject');
      const announcements = await Announcement.find({ targetAudience: { $in: ['all', 'student'] } }).sort({ date: -1 }).limit(5);

      return res.json({
        success: true,
        studentProfile: student,
        stats: {
          attendancePercentage,
          totalSubjects: subjects.length,
          pendingHomework: homework.length,
        },
        subjects,
        attendance: attendanceRecords.slice(0, 10),
        homework,
        results,
        announcements,
        timetable,
      });
    } else {
      // Mock Student Stats
      const studentRaw = mockDb.students.find((s) => s.user === req.user._id);
      if (!studentRaw) {
        return res.status(404).json({ success: false, message: 'Student profile not found' });
      }

      const cls = mockDb.classes.find((c) => c._id === studentRaw.class);
      const parent = mockDb.parents.find((p) => p._id === studentRaw.parent);
      const student = { ...studentRaw, class: cls, parent };

      const subjects = mockDb.subjects
        .filter((sub) => sub.class === student.class._id)
        .map((sub) => {
          const t = mockDb.teachers.find((teacher) => teacher._id === sub.teacher);
          return { ...sub, teacher: t };
        });

      const attendanceRecords = mockDb.attendance
        .filter((att) => att.student === student._id)
        .sort((a, b) => b.date - a.date);

      const totalDays = attendanceRecords.length;
      const presentDays = attendanceRecords.filter((att) => att.status === 'Present').length;
      const attendancePercentage = totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 100;

      const homework = mockDb.homework
        .filter((hw) => hw.class === student.class._id)
        .map((hw) => {
          const sub = mockDb.subjects.find((s) => s._id === hw.subject);
          const t = mockDb.teachers.find((teacher) => teacher._id === hw.createdBy);
          return { ...hw, subject: sub, createdBy: t };
        })
        .sort((a, b) => a.dueDate - b.dueDate);

      const results = mockDb.results
        .filter((resCard) => resCard.student === student._id)
        .map((resCard) => {
          const sub = mockDb.subjects.find((s) => s._id === resCard.subject);
          return { ...resCard, subject: sub };
        });

      const announcements = mockDb.announcements
        .filter((ann) => ['all', 'student'].includes(ann.targetAudience))
        .sort((a, b) => b.date - a.date)
        .slice(0, 5);

      return res.json({
        success: true,
        studentProfile: student,
        stats: {
          attendancePercentage,
          totalSubjects: subjects.length,
          pendingHomework: homework.length,
        },
        subjects,
        attendance: attendanceRecords.slice(0, 10),
        homework,
        results,
        announcements,
        timetable,
      });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const getParentStats = async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const parent = await Parent.findOne({ user: req.user._id });
      if (!parent) {
        return res.status(404).json({ success: false, message: 'Parent profile not found' });
      }

      const children = await Student.find({ parent: parent._id }).populate('class');
      const childrenData = await Promise.all(
        children.map(async (child) => {
          const attRecords = await Attendance.find({ student: child._id });
          const total = attRecords.length;
          const present = attRecords.filter((a) => a.status === 'Present').length;
          const attPct = total > 0 ? Math.round((present / total) * 100) : 100;
          const results = await Result.find({ student: child._id }).populate('subject');
          const homeworkList = await Homework.find({ class: child.class._id }).populate('subject');

          return {
            student: child,
            attendancePercentage: attPct,
            results,
            homeworkCount: homeworkList.length,
            homework: homeworkList,
          };
        })
      );

      const announcements = await Announcement.find({ targetAudience: { $in: ['all', 'parent'] } }).sort({ date: -1 }).limit(5);

      const feeDetails = {
        termFee: '₹15,000',
        paidFee: '₹15,000',
        dueFee: '₹0',
        status: 'Paid',
        dueDate: 'June 15, 2026',
      };

      return res.json({
        success: true,
        parentProfile: parent,
        children: childrenData,
        announcements,
        feeDetails,
      });
    } else {
      // Mock Parent Stats
      const parent = mockDb.parents.find((p) => p.user === req.user._id);
      if (!parent) {
        return res.status(404).json({ success: false, message: 'Parent profile not found' });
      }

      const childrenRaw = mockDb.students.filter((s) => s.parent === parent._id);
      const childrenData = childrenRaw.map((childRaw) => {
        const cls = mockDb.classes.find((c) => c._id === childRaw.class);
        const child = { ...childRaw, class: cls };

        const attRecords = mockDb.attendance.filter((att) => att.student === child._id);
        const total = attRecords.length;
        const present = attRecords.filter((a) => a.status === 'Present').length;
        const attPct = total > 0 ? Math.round((present / total) * 100) : 100;

        const results = mockDb.results
          .filter((res) => res.student === child._id)
          .map((res) => {
            const sub = mockDb.subjects.find((s) => s._id === res.subject);
            return { ...res, subject: sub };
          });

        const homeworkList = mockDb.homework
          .filter((hw) => hw.class === child.class._id)
          .map((hw) => {
            const sub = mockDb.subjects.find((s) => s._id === hw.subject);
            return { ...hw, subject: sub };
          });

        return {
          student: child,
          attendancePercentage: attPct,
          results,
          homeworkCount: homeworkList.length,
          homework: homeworkList,
        };
      });

      const announcements = mockDb.announcements
        .filter((ann) => ['all', 'parent'].includes(ann.targetAudience))
        .sort((a, b) => b.date - a.date)
        .slice(0, 5);

      const feeDetails = {
        termFee: '₹15,000',
        paidFee: '₹15,000',
        dueFee: '₹0',
        status: 'Paid',
        dueDate: 'June 15, 2026',
      };

      return res.json({
        success: true,
        parentProfile: parent,
        children: childrenData,
        announcements,
        feeDetails,
      });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

module.exports = {
  getAdminStats,
  getTeacherStats,
  getStudentStats,
  getParentStats,
};
