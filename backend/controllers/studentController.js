// controllers/studentController.js
const studentModel = require('../models/studentModel');
const userModel = require('../models/userModel');

const studentController = {
  // Admin: list all students (with optional pagination)
  listStudents: async (req, res) => {
    try {
      const { page, limit } = req.query;
      if (page && limit) {
        const p = Number(page);
        const l = Number(limit);
        const offset = (p - 1) * l;
        const rows = await studentModel.getAll({ limit: l, offset });
        return res.json({ students: rows });
      }
      const rows = await studentModel.getAll({});
      return res.json({ students: rows });
    } catch (err) {
      return res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Admin: create a student (also create user account optionally)
  createStudent: async (req, res) => {
    try {
      const { name, email, course, password } = req.body;
      if (!name || !email || !course) return res.status(400).json({ message: 'name, email, course required' });

      // create user with provided password or random
      const existing = await userModel.findByEmail(email);
      if (existing) return res.status(400).json({ message: 'Email already exists' });

      const { hashPassword } = require('../utils/hashPassword');
      const hashed = password ? await hashPassword(password) : await hashPassword(Math.random().toString(36).slice(-8));
      const user = await userModel.createUser({ name, email, password: hashed, role: 'student', is_verified: 1 });

      const student = await studentModel.create({ user_id: user.id, course });
      return res.status(201).json({ message: 'Student created', student });
    } catch (err) {
      return res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Admin or student: get single profile. Students can only get their own
  getProfile: async (req, res) => {
    try {
      const { id } = req.params; // this id is user_id OR student id endpoint design chosen below
      // allow requesting own profile by token (req.user.id)
      let userId = id;
      if (id === 'me') userId = req.user.id;

      const student = await studentModel.findByUserId(userId);
      if (!student) return res.status(404).json({ message: 'Student not found' });

      // if requester is student, ensure it's their own
      if (req.user.role === 'student' && req.user.id !== student.user_id) {
        return res.status(403).json({ message: 'Forbidden' });
      }
      return res.json({ student });
    } catch (err) {
      return res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Student can update their profile (name, email, course)
  updateProfile: async (req, res) => {
    try {
      const { id } = req.params; // 'me' or user id
      const userId = id === 'me' ? req.user.id : Number(id);
      if (req.user.role === 'student' && req.user.id !== userId) {
        return res.status(403).json({ message: 'Forbidden' });
      }

      const { name, email, course } = req.body;

      if (name || email) {
        await userModel.updateUserById(userId, { name, email });
      }

      if (course) {
        await studentModel.updateByUserId(userId, { course });
      }

      const updated = await studentModel.findByUserId(userId);
      return res.json({ message: 'Profile updated', student: updated });
    } catch (err) {
      return res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Admin: delete a student (cascades to user)
  deleteStudent: async (req, res) => {
    try {
      const { id } = req.params; // user id
      const userId = Number(id);
      await userModel.deleteUserById(userId); // cascades student deletion via FK
      return res.json({ message: 'Student (and user) deleted' });
    } catch (err) {
      return res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Admin: edit student (name/email/course)
  editStudent: async (req, res) => {
    try {
      const { id } = req.params; // user id
      const userId = Number(id);
      const { name, email, course } = req.body;
      if (name || email) await userModel.updateUserById(userId, { name, email });
      if (course) await studentModel.updateByUserId(userId, { course });
      const updated = await studentModel.findByUserId(userId);
      return res.json({ message: 'Student updated', student: updated });
    } catch (err) {
      return res.status(500).json({ message: 'Server error', error: err.message });
    }
  }
};

module.exports = studentController;
