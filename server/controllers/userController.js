const User = require('../models/User');
const bcrypt = require('bcryptjs');

// Profile Dekhna
const getProfile = async (req, res) => {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
};

// Profile Update Karna
const updateProfile = async (req, res) => {
    const { name, phone, resumeLink, skills, location, bio } = req.body;
    const user = await User.findByIdAndUpdate(
        req.user.id,
        { name, phone, resumeLink, skills, location, bio },
        { new: true }
    ).select('-password');
    res.json(user);
};

// Password Change Karna
const changePassword = async (req, res) => {
    const { oldPassword, newPassword } = req.body;
    const user = await User.findById(req.user.id);
    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Purana password galat hai' });
    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();
    res.json({ message: 'Password change ho gaya!' });
};

module.exports = { getProfile, updateProfile, changePassword };