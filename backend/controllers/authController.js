const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const User = require('../models/User');
const Student = require('../models/Student');
const Teacher = require('../models/Teacher');
const Parent = require('../models/Parent');
const mockDb = require('../config/mockDb');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'supersecretkey12345', {
    expiresIn: '30d',
  });
};

const registerUser = async (req, res) => {
  try {
    const { username, email, password, role } = req.body;

    if (mongoose.connection.readyState === 1) {
      const userExists = await User.findOne({ $or: [{ email }, { username }] });
      if (userExists) {
        return res.status(400).json({ success: false, message: 'User already exists' });
      }

      const user = await User.create({ username, email, password, role });
      return res.status(201).json({
        success: true,
        _id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      // Mock Register
      const userExists = mockDb.users.find((u) => u.email === email || u.username === username);
      if (userExists) {
        return res.status(400).json({ success: false, message: 'User already exists' });
      }

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      const newMockId = `u_${Date.now()}`;
      const newMockUser = {
        _id: newMockId,
        username,
        email,
        password: hashedPassword,
        role,
      };

      mockDb.users.push(newMockUser);

      return res.status(201).json({
        success: true,
        _id: newMockId,
        username,
        email,
        role,
        token: generateToken(newMockId),
      });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (mongoose.connection.readyState === 1) {
      const user = await User.findOne({ email }).select('+password');
      if (user && (await user.matchPassword(password))) {
        let profile = null;
        if (user.role === 'student') {
          profile = await Student.findOne({ user: user._id }).populate('class parent');
        } else if (user.role === 'teacher') {
          profile = await Teacher.findOne({ user: user._id });
        } else if (user.role === 'parent') {
          profile = await Parent.findOne({ user: user._id });
        }

        return res.json({
          success: true,
          _id: user._id,
          username: user.username,
          email: user.email,
          role: user.role,
          token: generateToken(user._id),
          profile,
        });
      } else {
        return res.status(401).json({ success: false, message: 'Invalid email or password' });
      }
    } else {
      // Mock Login
      const user = mockDb.users.find((u) => u.email === email);
      if (user && (await bcrypt.compare(password, user.password))) {
        let profile = null;

        if (user.role === 'student') {
          const rawProfile = mockDb.students.find((s) => s.user === user._id);
          if (rawProfile) {
            const cls = mockDb.classes.find((c) => c._id === rawProfile.class);
            const parent = mockDb.parents.find((p) => p._id === rawProfile.parent);
            profile = { ...rawProfile, class: cls, parent };
          }
        } else if (user.role === 'teacher') {
          profile = mockDb.teachers.find((t) => t.user === user._id) || null;
        } else if (user.role === 'parent') {
          profile = mockDb.parents.find((p) => p.user === user._id) || null;
        }

        return res.json({
          success: true,
          _id: user._id,
          username: user.username,
          email: user.email,
          role: user.role,
          token: generateToken(user._id),
          profile,
        });
      } else {
        return res.status(401).json({ success: false, message: 'Invalid email or password' });
      }
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const getMe = async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const user = await User.findById(req.user._id);
      let profile = null;

      if (user.role === 'student') {
        profile = await Student.findOne({ user: user._id }).populate('class parent');
      } else if (user.role === 'teacher') {
        profile = await Teacher.findOne({ user: user._id });
      } else if (user.role === 'parent') {
        profile = await Parent.findOne({ user: user._id });
      }

      return res.json({
        success: true,
        _id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        profile,
      });
    } else {
      // Mock getMe
      const user = mockDb.users.find((u) => u._id === req.user._id);
      if (!user) {
        return res.status(404).json({ success: false, message: 'User not found' });
      }

      let profile = null;
      if (user.role === 'student') {
        const rawProfile = mockDb.students.find((s) => s.user === user._id);
        if (rawProfile) {
          const cls = mockDb.classes.find((c) => c._id === rawProfile.class);
          const parent = mockDb.parents.find((p) => p._id === rawProfile.parent);
          profile = { ...rawProfile, class: cls, parent };
        }
      } else if (user.role === 'teacher') {
        profile = mockDb.teachers.find((t) => t.user === user._id) || null;
      } else if (user.role === 'parent') {
        profile = mockDb.parents.find((p) => p.user === user._id) || null;
      }

      return res.json({
        success: true,
        _id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        profile,
      });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getMe,
};
