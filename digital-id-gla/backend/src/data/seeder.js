const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Scheme = require('../models/Scheme');

dotenv.config();

const schemes = [
  {
    title: 'PM-Kisan Samman Nidhi',
    description: 'Financial support for small and marginal farmers.',
    benefits: '₹6000 per year in three equal installments.',
    eligibility: {
      occupations: ['Farmer'],
      maxIncome: 500000
    }
  },
  {
    title: 'Ayushman Bharat Yojana',
    description: 'Health insurance scheme for low-income citizens.',
    benefits: 'Health cover of up to ₹5 Lakhs per family per year.',
    eligibility: {
      maxIncome: 200000
    }
  },
  {
    title: 'Old Age Pension Scheme',
    description: 'Monthly pension for senior citizens with low income.',
    benefits: '₹1000 - ₹3000 monthly pension based on state.',
    eligibility: {
      minAge: 60,
      maxIncome: 100000
    }
  },
  {
    title: 'National Scholarship Portal',
    description: 'Financial assistance for meritorious students from low-income families.',
    benefits: 'Full tuition fee waiver and monthly stipend.',
    eligibility: {
      occupations: ['Student'],
      maxIncome: 250000
    }
  },
  {
    title: 'Beti Bachao Beti Padhao',
    description: 'Welfare services for the girl child.',
    benefits: 'Financial incentives for education and health of girl child.',
    eligibility: {
      maxAge: 18,
      occupations: ['Student', 'None']
    }
  }
];

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/digital-id-gla')
  .then(async () => {
    console.log('MongoDB Connected to seed data.');
    await Scheme.deleteMany(); // Clear existing schemes
    await Scheme.insertMany(schemes);
    console.log('Schemes imported successfully');
    process.exit();
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
