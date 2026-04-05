const Application = require('../models/Application');

exports.applyForScheme = async (req, res) => {
  try {
    const { userId, schemeId } = req.body;

    // Optional Check if already applied
    const existing = await Application.findOne({ user: userId, scheme: schemeId });
    if (existing) {
      return res.status(400).json({ message: 'You have already applied for this scheme.' });
    }

    const application = new Application({
      user: userId,
      scheme: schemeId,
      status: 'Applied' // 'Verified' or 'Rejected' can be simulated later
    });

    await application.save();

    // In a real hackathon project, we might simulate AI verification right here
    // Let's do a simple simulation: 20% chance of random "Verified" immediately
    if (Math.random() > 0.8) {
        application.status = 'Verified';
        await application.save();
    }

    res.status(201).json({ message: 'Application submitted successfully', application });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

exports.getUserApplications = async (req, res) => {
  try {
    const { userId } = req.params;
    const applications = await Application.find({ user: userId }).populate('scheme', 'title description benefits');
    res.status(200).json(applications);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};
