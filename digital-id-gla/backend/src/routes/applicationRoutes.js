const express = require('express');
const router = express.Router();
const applicationController = require('../controllers/applicationController');

router.post('/', applicationController.applyForScheme);
router.get('/user/:userId', applicationController.getUserApplications);

module.exports = router;
