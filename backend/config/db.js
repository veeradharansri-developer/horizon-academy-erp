const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/school_management';
    const conn = await mongoose.connect(mongoUri);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.log('==================================================================');
    console.warn(`[WARNING] Database connection failed: ${error.message}`);
    console.warn('[NOTICE] School Backend will run in fallback In-Memory MOCK MODE.');
    console.log('==================================================================');
  }
};

module.exports = connectDB;
