const mongoose = require('mongoose');

const connectDB = async (mongoUri) => {
  try {
    const uri = mongoUri || process.env.MONGO_URI;
    if (!uri) throw new Error('MONGO_URI not provided');
    
    await mongoose.connect(uri, {
      // Mongoose 7 no longer needs these options, but leaving harmless.
    });
    
    // Connection success message handled in server.js
    return true;
  } catch (err) {
    console.error('❌ MongoDB connection error:', err.message);
    throw err; // Re-throw so caller can handle
  }
};

module.exports = connectDB;
