const express = require('express');
const {
  getAll,
  getById,
  create,
  update,
  remove,
  getAllValidators,
  courseBodyValidators,
  idParamValidator,
} = require('../controllers/course.controller');
const auth = require('../middleware/auth.middleware');
const admin = require('../middleware/admin.middleware');
const validate = require('../middleware/validate.middleware');

const router = express.Router();

// Public
router.get('/', getAllValidators, validate, getAll);
router.get('/:id', idParamValidator, validate, getById);

// Admin protected
router.post('/', auth, admin, courseBodyValidators, validate, create);
router.put('/:id', auth, admin, idParamValidator.concat(courseBodyValidators), validate, update);
router.delete('/:id', auth, admin, idParamValidator, validate, remove);

module.exports = router;

