const express = require('express');
const { idParamValidator, updateValidators, getProfile, updateProfile } = require('../controllers/student.controller');
const auth = require('../middleware/auth.middleware');
const validate = require('../middleware/validate.middleware');

const router = express.Router();

router.use(auth);

router.get('/:id', idParamValidator, validate, getProfile);
router.put('/:id', idParamValidator.concat(updateValidators), validate, updateProfile);

module.exports = router;

