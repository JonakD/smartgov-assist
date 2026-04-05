const express = require('express');
const router = express.Router();
const schemeController = require('../controllers/schemeController');

router.get('/', schemeController.getAllSchemes);
router.get('/recommended/:userId', schemeController.getRecommendedSchemes);
router.get('/:id', schemeController.getSchemeById);

module.exports = router;
