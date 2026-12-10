const express = require('express');
const router = express.Router();
const { applyJob, getMyApplications, getApplicantsForJob } = require('../controllers/applicationController');
const protect = require('../middleware/auth');

router.post('/', protect, applyJob);
router.get('/my', protect, getMyApplications);
router.get('/job/:jobId', protect, getApplicantsForJob);

module.exports = router;