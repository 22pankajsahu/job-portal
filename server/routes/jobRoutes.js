const express = require('express');
const router = express.Router();
// const { getAllJobs, getJobById, createJob } = require('../controllers/jobController');
const { getAllJobs, getJobById, createJob, deleteJob, updateJob } = require('../controllers/jobController');
const protect = require('../middleware/auth');

router.get('/', getAllJobs);
router.get('/:id', getJobById);
router.post('/', protect, createJob);
router.delete('/:id', protect, deleteJob);
router.put('/:id', protect, updateJob);

module.exports = router;
