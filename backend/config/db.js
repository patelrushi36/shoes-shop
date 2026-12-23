const mongoose = require('mongoose');

/**
 * Connect to MongoDB using the MONGODB_URI environment variable.
 */
const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/shoes_shop';
  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    if (uri.includes('mongodb+srv://')) {
      console.error(
        'Atlas tip: Check your username/password, ensure your IP is whitelisted in Atlas Network Access, and include the database name (e.g. /shoes_shop) in MONGODB_URI.'
      );
    }
    process.exit(1);
  }
};

module.exports = connectDB;
