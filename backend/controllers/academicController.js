const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Student = require('../models/Student');
const Teacher = require('../models/Teacher');
const Parent = require('../models/Parent');
const Class = require('../models/Class');
const Subject = require('../models/Subject');
const Announcement = require('../models/Announcement');
const Event = require('../models/Event');
const mockDb = require('../config/mockDb');

const getAnnouncements = async (req, res) => {
  try {
    const audience = req.query.audience || 'all';

    if (mongoose.connection.readyState === 1) {
      const filter = audience === 'all' ? {} : { targetAudience: { $in: ['all', audience] } };
      const announcements = await Announcement.find(filter).sort({ date: -1 });
      return res.json({ success: true, announcements });
    } else {
      // Mock announcements
      const announcements = mockDb.announcements
        .filter((ann) => audience === 'all' || ['all', audience].includes(ann.targetAudience))
        .sort((a, b) => b.date - a.date);
      return res.json({ success: true, announcements });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const createAnnouncement = async (req, res) => {
  try {
    const { title, content, targetAudience } = req.body;

    if (mongoose.connection.readyState === 1) {
      const announcement = await Announcement.create({
        title,
        content,
        targetAudience: targetAudience || 'all',
      });
      return res.status(201).json({ success: true, announcement });
    } else {
      // Mock create announcement
      const announcement = {
        _id: `ann_mock_${Date.now()}`,
        title,
        content,
        targetAudience: targetAudience || 'all',
        date: new Date(),
      };
      mockDb.announcements.push(announcement);
      return res.status(201).json({ success: true, announcement });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const getEvents = async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const events = await Event.find().sort({ date: -1 });
      return res.json({ success: true, events });
    } else {
      // Mock events
      const events = mockDb.events.slice().sort((a, b) => b.date - a.date);
      return res.json({ success: true, events });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const createEvent = async (req, res) => {
  try {
    const { title, description, date, location, images } = req.body;

    if (mongoose.connection.readyState === 1) {
      const event = await Event.create({
        title,
        description,
        date,
        location,
        images: images || [],
      });
      return res.status(201).json({ success: true, event });
    } else {
      // Mock create event
      const event = {
        _id: `ev_mock_${Date.now()}`,
        title,
        description,
        date: new Date(date),
        location: location || 'School Campus',
        images: images || [],
      };
      mockDb.events.push(event);
      return res.status(201).json({ success: true, event });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const submitAdmissionForm = async (req, res) => {
  try {
    const { studentName, parentName, email, phone, appliedClass } = req.body;

    const newAdmission = {
      id: `ADM${String(mockDb.admissions.length + 1).padStart(3, '0')}`,
      studentName,
      parentName,
      email,
      phone,
      appliedClass,
      status: 'Pending',
      date: new Date(),
    };

    mockDb.admissions.push(newAdmission);
    return res.status(201).json({ success: true, message: 'Application submitted successfully', data: newAdmission });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const getAdmissions = async (req, res) => {
  try {
    return res.json({ success: true, admissions: mockDb.admissions });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const updateAdmissionStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const admission = mockDb.admissions.find((adm) => adm.id === req.params.id);
    if (!admission) {
      return res.status(404).json({ success: false, message: 'Admission application not found' });
    }
    admission.status = status;
    return res.json({ success: true, admission });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const updateClass = async (req, res) => {
  try {
    const { name, section, classTeacherId } = req.body;

    if (mongoose.connection.readyState === 1) {
      const updatedClass = await Class.findByIdAndUpdate(
        req.params.id,
        { name, section, classTeacher: classTeacherId || null },
        { new: true }
      );
      if (!updatedClass) {
        return res.status(404).json({ success: false, message: 'Class not found' });
      }
      return res.json({ success: true, class: updatedClass });
    } else {
      const classItem = mockDb.classes.find((cls) => cls._id === req.params.id);
      if (!classItem) {
        return res.status(404).json({ success: false, message: 'Class not found' });
      }
      classItem.name = name || classItem.name;
      classItem.section = section || classItem.section;
      classItem.classTeacher = classTeacherId || classItem.classTeacher;
      return res.json({ success: true, class: classItem });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const submitInquiry = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    const newInquiry = {
      id: `INQ${String(mockDb.inquiries.length + 1).padStart(3, '0')}`,
      name,
      email,
      subject,
      message,
      date: new Date(),
      status: 'New',
    };
    mockDb.inquiries.push(newInquiry);
    return res.status(201).json({ success: true, message: 'Inquiry submitted successfully', data: newInquiry });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const getInquiries = async (req, res) => {
  try {
    return res.json({ success: true, inquiries: mockDb.inquiries });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const createStudentProfile = async (req, res) => {
  try {
    const {
      username,
      email,
      password,
      name,
      rollNo,
      classId,
      dob,
      gender,
      address,
      parentName,
      parentEmail,
      parentPassword,
      parentPhone,
      parentOccupation,
    } = req.body;

    if (mongoose.connection.readyState === 1) {
      const userExists = await User.findOne({ email });
      if (userExists) {
        return res.status(400).json({ success: false, message: 'Student email already exists' });
      }

      const studentUser = await User.create({ username, email, password, role: 'student' });
      let parentUser = await User.findOne({ email: parentEmail });
      let parentProfile;

      if (!parentUser) {
        parentUser = await User.create({
          username: parentEmail.split('@')[0],
          email: parentEmail,
          password: parentPassword || 'parent123',
          role: 'parent',
        });
        parentProfile = await Parent.create({
          user: parentUser._id,
          name: parentName,
          email: parentEmail,
          phone: parentPhone,
          occupation: parentOccupation || 'Business',
        });
      } else {
        parentProfile = await Parent.findOne({ user: parentUser._id });
      }

      const studentProfile = await Student.create({
        user: studentUser._id,
        name,
        rollNo,
        class: classId,
        parent: parentProfile._id,
        dob: new Date(dob),
        gender,
        address,
      });

      return res.status(201).json({ success: true, student: studentProfile });
    } else {
      // Mock create student profile
      const userExists = mockDb.users.find((u) => u.email === email);
      if (userExists) {
        return res.status(400).json({ success: false, message: 'Student email already exists' });
      }

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password || 'student123', salt);
      const studentUserMockId = `u_s_${Date.now()}`;

      // Create Student User
      const newStudentUser = {
        _id: studentUserMockId,
        username,
        email,
        password: hashedPassword,
        role: 'student',
      };
      mockDb.users.push(newStudentUser);

      // Create Parent Profile
      let parentUser = mockDb.users.find((u) => u.email === parentEmail);
      let parentProfile;

      if (!parentUser) {
        const parentUserMockId = `u_p_${Date.now()}`;
        const parentPassHashed = await bcrypt.hash(parentPassword || 'parent123', salt);
        parentUser = {
          _id: parentUserMockId,
          username: parentEmail.split('@')[0],
          email: parentEmail,
          password: parentPassHashed,
          role: 'parent',
        };
        mockDb.users.push(parentUser);

        parentProfile = {
          _id: `p_${Date.now()}`,
          user: parentUserMockId,
          name: parentName,
          email: parentEmail,
          phone: parentPhone,
          occupation: parentOccupation || 'Business',
        };
        mockDb.parents.push(parentProfile);
      } else {
        parentProfile = mockDb.parents.find((p) => p.user === parentUser._id);
      }

      // Create Student Profile
      const studentProfile = {
        _id: `s_${Date.now()}`,
        user: studentUserMockId,
        name,
        rollNo,
        class: classId,
        parent: parentProfile._id,
        dob: new Date(dob),
        gender,
        address,
        admissionDate: new Date(),
      };
      mockDb.students.push(studentProfile);

      return res.status(201).json({ success: true, student: studentProfile });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const createTeacherProfile = async (req, res) => {
  try {
    const { username, email, password, name, phone, qualification, specialization } = req.body;

    if (mongoose.connection.readyState === 1) {
      const userExists = await User.findOne({ email });
      if (userExists) {
        return res.status(400).json({ success: false, message: 'Teacher email already exists' });
      }

      const teacherUser = await User.create({ username, email, password, role: 'teacher' });
      const teacherProfile = await Teacher.create({
        user: teacherUser._id,
        name,
        email,
        phone,
        qualification,
        specialization,
      });

      return res.status(201).json({ success: true, teacher: teacherProfile });
    } else {
      // Mock create teacher
      const userExists = mockDb.users.find((u) => u.email === email);
      if (userExists) {
        return res.status(400).json({ success: false, message: 'Teacher email already exists' });
      }

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password || 'teacher123', salt);
      const teacherUserMockId = `u_t_${Date.now()}`;

      const newTeacherUser = {
        _id: teacherUserMockId,
        username,
        email,
        password: hashedPassword,
        role: 'teacher',
      };
      mockDb.users.push(newTeacherUser);

      const teacherProfile = {
        _id: `t_${Date.now()}`,
        user: teacherUserMockId,
        name,
        email,
        phone,
        qualification,
        specialization,
        joiningDate: new Date(),
      };
      mockDb.teachers.push(teacherProfile);

      return res.status(201).json({ success: true, teacher: teacherProfile });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const createClass = async (req, res) => {
  try {
    const { name, section, classTeacherId } = req.body;

    if (mongoose.connection.readyState === 1) {
      const classObj = await Class.create({
        name,
        section,
        classTeacher: classTeacherId || null,
      });
      return res.status(201).json({ success: true, class: classObj });
    } else {
      // Mock create class
      const classObj = {
        _id: `cls_${Date.now()}`,
        name,
        section,
        classTeacher: classTeacherId || null,
      };
      mockDb.classes.push(classObj);
      return res.status(201).json({ success: true, class: classObj });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const getTeachers = async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const teachers = await Teacher.find();
      return res.json({ success: true, teachers });
    } else {
      // Mock get teachers
      return res.json({ success: true, teachers: mockDb.teachers });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const getStudents = async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const students = await Student.find().populate('class parent');
      return res.json({ success: true, students });
    } else {
      // Mock get students
      const students = mockDb.students.map((stud) => {
        const cls = mockDb.classes.find((c) => c._id === stud.class);
        const parent = mockDb.parents.find((p) => p._id === stud.parent);
        return { ...stud, class: cls, parent };
      });
      return res.json({ success: true, students });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

module.exports = {
  getAnnouncements,
  createAnnouncement,
  getEvents,
  createEvent,
  submitAdmissionForm,
  getAdmissions,
  updateAdmissionStatus,
  updateClass,
  submitInquiry,
  getInquiries,
  createStudentProfile,
  createTeacherProfile,
  createClass,
  getTeachers,
  getStudents,
};
