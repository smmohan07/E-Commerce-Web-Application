const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const connectDB = require('../config/db');
const User = require('../models/User');

dotenv.config();
const seedAdmin = async () => {
  try {
    const adminEmail = 'admin@example.com';
    const exists = await User.findOne({ email: adminEmail });
    if (!exists) {
      const password = await bcrypt.hash('admin123', 10);
      await User.create({ name: 'Admin', email: adminEmail, password, role: 'admin' });
      console.log('Seeded admin user: admin@example.com / admin123');
    } else {
      console.log('Admin user already exists');
    }
    return;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

const run = async () => {
  try {
    await connectDB();
    await seedAdmin();
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
};

run();
