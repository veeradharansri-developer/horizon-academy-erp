const mongoose = require('mongoose');
const Teacher = require('../models/Teacher');
const Student = require('../models/Student');
const Class = require('../models/Class');
const Subject = require('../models/Subject');
const Attendance = require('../models/Attendance');
const Homework = require('../models/Homework');
const Result = require('../models/Result');
const mockDb = require('../config/mockDb');

const getClassStudents = async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const students = await Student.find({ class: req.params.classId }).sort({ name: 1 });
      return res.json({ success: true, students });
    } else {
      // Mock get students
      const students = mockDb.students
        .filter((s) => s.class === req.params.classId)
        .sort((a, b) => a.name.localeCompare(b.name));
      return res.json({ success: true, students });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const createHomework = async (req, res) => {
  try {
    const { title, description, classId, subjectId, dueDate, attachmentName, attachmentUrl } = req.body;

    if (mongoose.connection.readyState === 1) {
      const teacher = await Teacher.findOne({ user: req.user._id });
      if (!teacher) {
        return res.status(404).json({ success: false, message: 'Teacher profile not found' });
      }

      const attachments = [];
      if (attachmentName && attachmentUrl) {
        attachments.push({ name: attachmentName, url: attachmentUrl });
      }

      const homework = await Homework.create({
        title,
        description,
        class: classId,
        subject: subjectId,
        dueDate,
        attachments,
        createdBy: teacher._id,
      });

      return res.status(201).json({ success: true, homework });
    } else {
      // Mock create homework
      const teacher = mockDb.teachers.find((t) => t.user === req.user._id);
      if (!teacher) {
        return res.status(404).json({ success: false, message: 'Teacher profile not found' });
      }

      const attachments = [];
      if (attachmentName && attachmentUrl) {
        attachments.push({ name: attachmentName, url: attachmentUrl });
      }

      const homework = {
        _id: `hw_mock_${Date.now()}`,
        title,
        description,
        class: classId,
        subject: subjectId,
        dueDate: new Date(dueDate),
        attachments,
        createdBy: teacher._id,
        createdAt: new Date(),
      };

      mockDb.homework.push(homework);
      return res.status(201).json({ success: true, homework });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const markAttendance = async (req, res) => {
  try {
    const { classId, date, attendanceRecords } = req.body;

    if (mongoose.connection.readyState === 1) {
      const teacher = await Teacher.findOne({ user: req.user._id });
      if (!teacher) {
        return res.status(404).json({ success: false, message: 'Teacher profile not found' });
      }

      const savedRecords = [];
      for (const record of attendanceRecords) {
        const att = await Attendance.findOneAndUpdate(
          { student: record.studentId, date: new Date(date) },
          {
            student: record.studentId,
            date: new Date(date),
            status: record.status,
            markedBy: teacher._id,
          },
          { upsert: true, new: true }
        );
        savedRecords.push(att);
      }

      return res.json({ success: true, count: savedRecords.length, records: savedRecords });
    } else {
      // Mock mark attendance
      const teacher = mockDb.teachers.find((t) => t.user === req.user._id);
      if (!teacher) {
        return res.status(404).json({ success: false, message: 'Teacher profile not found' });
      }

      const savedRecords = [];
      const inputDate = new Date(date).toDateString();

      for (const record of attendanceRecords) {
        let att = mockDb.attendance.find(
          (a) => a.student === record.studentId && new Date(a.date).toDateString() === inputDate
        );

        if (att) {
          att.status = record.status;
          att.markedBy = teacher._id;
        } else {
          att = {
            _id: `att_mock_${Date.now()}_${record.studentId}`,
            student: record.studentId,
            date: new Date(date),
            status: record.status,
            markedBy: teacher._id,
          };
          mockDb.attendance.push(att);
        }
        savedRecords.push(att);
      }

      return res.json({ success: true, count: savedRecords.length, records: savedRecords });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const uploadResult = async (req, res) => {
  try {
    const { studentId, subjectId, examType, marksObtained, totalMarks, grade, remarks } = req.body;

    if (mongoose.connection.readyState === 1) {
      const result = await Result.create({
        student: studentId,
        subject: subjectId,
        examType,
        marksObtained,
        totalMarks,
        grade,
        remarks,
      });

      return res.status(201).json({ success: true, result });
    } else {
      // Mock upload result
      const result = {
        _id: `res_mock_${Date.now()}`,
        student: studentId,
        subject: subjectId,
        examType,
        marksObtained: Number(marksObtained),
        totalMarks: Number(totalMarks),
        grade,
        remarks,
        createdAt: new Date(),
      };

      mockDb.results.push(result);
      return res.status(201).json({ success: true, result });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

module.exports = {
  getClassStudents,
  createHomework,
  markAttendance,
  uploadResult,
};
