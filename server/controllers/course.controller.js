const { body, param, query } = require('express-validator');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const { sendSuccess, sendError } = require('../utils/response');

const getAllValidators = [
  query('department').optional().isString(),
  query('status').optional().isIn(['active', 'inactive']),
  query('search').optional().isString(),
];

const courseBodyValidators = [
  body('courseCode').isString().isLength({ min: 2, max: 10 }),
  body('courseName').isString().isLength({ min: 3, max: 100 }),
  body('department').isIn(['CS', 'ECE', 'ME', 'Civil', 'MBA', 'BBA', 'Physics', 'Mathematics']),
  body('instructor').isString().isLength({ min: 2 }),
  body('creditHours').isInt({ min: 1, max: 6 }),
  body('capacity').isInt({ min: 1, max: 500 }),
  body('status').optional().isIn(['active', 'inactive']),
];

const idParamValidator = [param('id').isMongoId()];

const getAll = async (req, res) => {
  try {
    const { department, status, search } = req.query;
    const filter = {};

    if (department) filter.department = department;
    if (status) filter.status = status;
    if (search) {
      filter.$or = [
        { courseName: new RegExp(search, 'i') },
        { courseCode: new RegExp(search, 'i') },
        { instructor: new RegExp(search, 'i') },
      ];
    }

    const courses = await Course.find(filter).sort({ createdAt: -1 });
    return sendSuccess(res, courses, 'Courses fetched');
  } catch (error) {
    return sendError(res, error.message || 'Failed to fetch courses', 500);
  }
};

const getById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return sendError(res, 'Course not found', 404);
    }
    return sendSuccess(res, course, 'Course fetched');
  } catch (error) {
    return sendError(res, error.message || 'Failed to fetch course', 500);
  }
};

const create = async (req, res) => {
  try {
    const { courseCode } = req.body;
    const existing = await Course.findOne({ courseCode });
    if (existing) {
      return sendError(res, 'Course code must be unique', 409);
    }

    const course = await Course.create(req.body);
    return sendSuccess(res, course, 'Course created', 201);
  } catch (error) {
    return sendError(res, error.message || 'Failed to create course', 500);
  }
};

const update = async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!course) {
      return sendError(res, 'Course not found', 404);
    }
    return sendSuccess(res, course, 'Course updated');
  } catch (error) {
    return sendError(res, error.message || 'Failed to update course', 500);
  }
};

const remove = async (req, res) => {
  try {
    const hasEnrollments = await Enrollment.exists({
      course: req.params.id,
      status: { $in: ['active', 'completed'] },
    });

    if (hasEnrollments) {
      return sendError(res, 'Cannot delete course with active or completed enrollments', 400);
    }

    const deleted = await Course.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return sendError(res, 'Course not found', 404);
    }

    return sendSuccess(res, null, 'Course deleted');
  } catch (error) {
    return sendError(res, error.message || 'Failed to delete course', 500);
  }
};

module.exports = {
  getAllValidators,
  courseBodyValidators,
  idParamValidator,
  getAll,
  getById,
  create,
  update,
  remove,
};

