const { body, param } = require('express-validator');
const Student = require('../models/Student');
const { sendSuccess, sendError } = require('../utils/response');

const idParamValidator = [param('id').isMongoId()];

const updateValidators = [
  body('fullName').optional().isString().isLength({ min: 2 }),
  body('phone').optional().isString(),
  body('department')
    .optional()
    .isIn(['CS', 'ECE', 'ME', 'Civil', 'MBA', 'BBA', 'Physics', 'Mathematics']),
  body('yearOfStudy').optional().isInt({ min: 1, max: 4 }),
  body('dateOfBirth').optional().isISO8601(),
];

const canAccessProfile = (reqUser, targetId) =>
  reqUser && (reqUser.id === targetId || reqUser.role === 'admin');

const getProfile = async (req, res) => {
  try {
    if (!canAccessProfile(req.user, req.params.id)) {
      return sendError(res, 'Not authorized to view this profile', 403);
    }

    const student = await Student.findById(req.params.id);
    if (!student) {
      return sendError(res, 'Student not found', 404);
    }

    return sendSuccess(res, student, 'Profile fetched');
  } catch (error) {
    return sendError(res, error.message || 'Failed to fetch profile', 500);
  }
};

const updateProfile = async (req, res) => {
  try {
    if (!canAccessProfile(req.user, req.params.id)) {
      return sendError(res, 'Not authorized to update this profile', 403);
    }

    const disallowed = ['email', 'password', 'role', 'studentId', '_id'];
    disallowed.forEach((field) => delete req.body[field]);

    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!student) {
      return sendError(res, 'Student not found', 404);
    }

    return sendSuccess(res, student, 'Profile updated');
  } catch (error) {
    return sendError(res, error.message || 'Failed to update profile', 500);
  }
};

module.exports = {
  idParamValidator,
  updateValidators,
  getProfile,
  updateProfile,
};

