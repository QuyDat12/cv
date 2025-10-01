const express = require('express');
const router = express.Router();

const cvController = require('../app/controllers/CVController');

router.use('/:slug', cvController.index);
router.use('/', cvController.index);

module.exports = router;