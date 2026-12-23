require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Product = require('../models/Product');
const User = require('../models/User');
const sampleProducts = require('./sampleProducts');

const seedData = async () => {
  await connectDB();

  try {
    await Product.deleteMany({});
    await Product.insertMany(sampleProducts);
    console.log(`Seeded ${sampleProducts.length} sample shoe products.`);

    const adminEmail = 'admin@shoesshop.com';
    const existingAdmin = await User.findOne({ email: adminEmail });
    if (!existingAdmin) {
      await User.create({
        name: 'Store Admin',
        email: adminEmail,
        password: 'admin123',
        role: 'admin',
      });
      console.log('Created default admin account: admin@shoesshop.com / admin123');
    }
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
  }
};

seedData();
