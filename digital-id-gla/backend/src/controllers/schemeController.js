const Scheme = require('../models/Scheme');
const User = require('../models/User');

// Get all schemes
exports.getAllSchemes = async (req, res) => {
  try {
    const schemes = await Scheme.find({});
    res.json(schemes);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// Get single scheme by ID
exports.getSchemeById = async (req, res) => {
  try {
    const scheme = await Scheme.findById(req.params.id);
    if (!scheme) return res.status(404).json({ message: 'Scheme not found' });
    res.json(scheme);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// Recommendation Engine Logic
exports.getRecommendedSchemes = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    // AI/Rule-based smart suggestion based on user's profile
    const allSchemes = await Scheme.find({});
    const recommended = allSchemes.filter(scheme => {
      let isEligible = true;
      if (scheme.eligibility.minAge && user.age < scheme.eligibility.minAge) isEligible = false;
      if (scheme.eligibility.maxAge && user.age > scheme.eligibility.maxAge) isEligible = false;
      if (scheme.eligibility.maxIncome && user.income > scheme.eligibility.maxIncome) isEligible = false;
      
      // If scheme has specific occupations, check if user matches
      if (scheme.eligibility.occupations && scheme.eligibility.occupations.length > 0) {
        if (!scheme.eligibility.occupations.includes(user.occupation)) {
          isEligible = false;
        }
      }
      return isEligible;
    });

    res.json(recommended);
  } catch (error) {
    console.error('Recommendation Error:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};
