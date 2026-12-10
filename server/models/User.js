const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user',
  },
  // ===== NAYE WALE - PROFILE KE LIYE =====
  // Inko required nahi kiya, isliye purana Register nahi tootega
  phone: {
    type: String,
    default: '',
  },
  resumeLink: {
    type: String,
    default: '',
  },
  skills: {
    type: String,
    default: '',
  },
  location: {
    type: String,
    default: '',
  },
  bio: {
    type: String,
    default: '',
  },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);