const Job = require('../models/Job');

// 1. Saari Jobs laana + Search + Filter
const getAllJobs = async (req, res) => {
  try {
    const { search, location, type } = req.query;
    let filter = {};

    if (search) {
      filter.title = { $regex: search, $options: 'i' };
    }
    if (location) {
      filter.location = { $regex: location, $options: 'i' };
    }
    if (type) {
      filter.type = type;
    }

    const jobs = await Job.find(filter).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 2. Ek Job ki detail
const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job nahi mili' });
    res.json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 3. Nayi Job Post karna
const createJob = async (req, res) => {
  try {
    const { title, company, location, salary, type, description } = req.body;
    const job = await Job.create({
      title, company, location, salary, type, description,
      postedBy: req.user.id
    });
    res.status(201).json({ message: 'Job Post Ho Gayi', job });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 4. Job Delete karna
const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job nahi mili' });
    if (job.postedBy.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Ye Job teri nahi hai, delete nahi kar sakta' });
    }
    await job.deleteOne();
    res.json({ message: 'Job delete ho gayi' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 5. Job Edit karna
const updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job nahi mili' });
    if (job.postedBy.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Ye Job teri nahi hai' });
    }
    const updated = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAllJobs, getJobById, createJob, deleteJob, updateJob };