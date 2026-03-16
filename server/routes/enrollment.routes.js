const express = require('express');
const { enroll, getMy, drop, enrollValidators, dropValidators } = require('../controllers/enrollment.controller');
const auth = require('../middleware/auth.middleware');
const validate = require('../middleware/validate.middleware');

const router = express.Router();

router.use(auth);

router.get('/my', getMy);
router.post('/', enrollValidators, validate, enroll);
router.delete('/:id', dropValidators, validate, drop);

module.exports = router;

