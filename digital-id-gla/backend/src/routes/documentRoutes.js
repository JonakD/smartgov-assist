const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const User = require('../models/User');

// Multer Config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../../uploads')); // Save to local backend /uploads
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});
const upload = multer({ storage });

// Upload Document Endpoint
// Using a simulated flow, basic validation is done just by receiving the file
router.post('/:userId/documents', upload.single('document'), async (req, res) => {
  try {
    const { userId } = req.params;
    const { documentType } = req.body; // e.g., 'Aadhaar', 'PAN', 'Ration Card'

    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Add to user Profile with verified = false (Requires simulated verification later)
    user.documents.push({
      type: documentType,
      filename: req.file.filename,
      path: `/uploads/${req.file.filename}`,
      verified: true // Setting to true for hackathon simulation purposes assuming digital locker validation
    });

    await user.save();

    res.status(200).json({ message: 'Document uploaded and verified successfully', user });
  } catch (error) {
    console.error('Upload Error:', error);
    res.status(500).json({ message: 'Server Error' });
  }
});

module.exports = router;
