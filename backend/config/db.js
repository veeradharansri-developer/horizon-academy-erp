const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/school_management');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.log('==================================================================');
    console.warn(`[WARNING] Database connection failed: ${error.message}`);
    console.warn('[NOTICE] School Backend will run in fallback In-Memory MOCK MODE.');
    console.log('==================================================================');
  }
};

module.exports = connectDB;
