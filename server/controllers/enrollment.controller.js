const { body, param } = require('express-validator');
const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');
const Student = require('../models/Student');
const { sendSuccess, sendError } = require('../utils/response');

const enrollValidators = [body('courseId').isMongoId()];

const enroll = async (req, res) => {
  try {
    const { courseId } = req.body;
    const studentId = req.user.id;

    const existing = await Enrollment.findOne({
      student: studentId,
      course: courseId,
      status: { $ne: 'dropped' },
    });
    if (existing) {
      return sendError(res, 'Already enrolled in this course', 409);
    }

    const course = await Course.findById(courseId);
    if (!course) {
      return sendError(res, 'Course not found', 404);
    }
    if (course.enrolledCount >= course.capacity) {
      return sendError(res, 'Course is full', 400);
    }

    const enrollment = await Enrollment.create({
      student: studentId,
      course: courseId,
    });

    course.enrolledCount += 1;
    await course.save();

    await Student.findByIdAndUpdate(studentId, {
      $addToSet: { enrolledCourses: courseId },
    });

    const populated = await enrollment.populate('course');
    return sendSuccess(res, populated, 'Enrolled successfully', 201);
  } catch (error) {
    return sendError(res, error.message || 'Failed to enroll', 500);
  }
};

const getMy = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ student: req.user.id })
      .populate('course')
      .sort({ enrolledAt: -1 });

    return sendSuccess(res, enrollments, 'Enrollments fetched');
  } catch (error) {
    return sendError(res, error.message || 'Failed to fetch enrollments', 500);
  }
};

const dropValidators = [param('id').isMongoId()];

const drop = async (req, res) => {
  try {
    const enrollment = await Enrollment.findById(req.params.id);
    if (!enrollment) {
      return sendError(res, 'Enrollment not found', 404);
    }

    if (enrollment.student.toString() !== req.user.id) {
      return sendError(res, 'Not authorized to drop this enrollment', 403);
    }

    if (enrollment.status === 'dropped') {
      return sendError(res, 'Enrollment already dropped', 400);
    }

    enrollment.status = 'dropped';
    await enrollment.save();

    const course = await Course.findById(enrollment.course);
    if (course && course.enrolledCount > 0) {
      course.enrolledCount -= 1;
      await course.save();
    }

    await Student.findByIdAndUpdate(enrollment.student, {
      $pull: { enrolledCourses: enrollment.course },
    });

    return sendSuccess(res, enrollment, 'Enrollment dropped');
  } catch (error) {
    return sendError(res, error.message || 'Failed to drop enrollment', 500);
  }
};

module.exports = {
  enrollValidators,
  dropValidators,
  enroll,
  getMy,
  drop,
};

