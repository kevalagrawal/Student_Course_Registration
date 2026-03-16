const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body } = require('express-validator');
const Student = require('../models/Student');
const { sendSuccess, sendError } = require('../utils/response');

const registerValidators = [
  body('fullName').isString().isLength({ min: 2 }).withMessage('Full name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
];

const loginValidators = [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required'),
];

const createToken = (student) => {
  const payload = {
    id: student._id,
    email: student.email,
    role: student.role,
  };
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });
};

const register = async (req, res) => {
  try {
    const { fullName, email, password, ...rest } = req.body;

    const existing = await Student.findOne({ email });
    if (existing) {
      return sendError(res, 'Email already registered', 409);
    }

    const student = await Student.create({
      fullName,
      email,
      password,
      ...rest,
    });

    const token = createToken(student);
    return sendSuccess(
      res,
      {
        token,
        user: student,
      },
      'Registration successful',
      201
    );
  } catch (error) {
    return sendError(res, error.message || 'Registration failed', 500);
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const student = await Student.findOne({ email }).select('+password');
    if (!student) {
      return sendError(res, 'Invalid credentials', 401);
    }

    const isMatch = await bcrypt.compare(password, student.password);
    if (!isMatch) {
      return sendError(res, 'Invalid credentials', 401);
    }

    const token = createToken(student);
    const safeStudent = student.toObject();
    delete safeStudent.password;

    return sendSuccess(res, { token, user: safeStudent }, 'Login successful');
  } catch (error) {
    return sendError(res, error.message || 'Login failed', 500);
  }
};

module.exports = {
  registerValidators,
  loginValidators,
  register,
  login,
};

