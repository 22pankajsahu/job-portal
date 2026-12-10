const Application = require('../models/Application');
const Job = require('../models/Job');

// 1. Job pe Apply karna
const applyJob = async (req, res) => {
  try {
    const { jobId, name, email, resumeLink, coverLetter } = req.body;

    // Ek banda ek job pe 2 baar apply na kar paye
    const alreadyApplied = await Application.findOne({ job: jobId, applicant: req.user.id });
    if (alreadyApplied) {
      return res.status(400).json({ message: 'Tu is job pe pehle hi apply kar chuka hai' });
    }

    const application = await Application.create({
      job: jobId,
      applicant: req.user.id,
      name, email, resumeLink, coverLetter
    });

    res.status(201).json({ message: 'Apply Ho Gaya!', application });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 2. Meri saari Applications dekhna
const getMyApplications = async (req, res) => {
  try {
    const apps = await Application.find({ applicant: req.user.id })
      .populate('job', 'title company location salary')
      .sort({ createdAt: -1 });
    res.json(apps);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 3. Kisi Job pe kisne Apply kiya - ye dekhna
const getApplicantsForJob = async (req, res) => {
  try {
    const jobId = req.params.jobId;
    const job = await Job.findById(jobId);
    if (!job) return res.status(404).json({ message: 'Job nahi mili' });

    // Sirf wahi dekh paye jisne Job Post ki hai
    if (job.postedBy.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Ye Job teri nahi hai' });
    }

    const apps = await Application.find({ job: jobId })
      .populate('applicant', 'name email')
      .sort({ createdAt: -1 });
    res.json(apps);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { applyJob, getMyApplications, getApplicantsForJob };