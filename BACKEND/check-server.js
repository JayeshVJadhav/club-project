/**
 * Quick diagnostic script to check if everything is set up correctly
 * Run: node check-server.js
 */

require('dotenv').config();

console.log('\n🔍 Backend Server Diagnostics\n');
console.log('═══════════════════════════════════════════════════\n');

// Check environment variables
console.log('1. Environment Variables:');
console.log(`   PORT: ${process.env.PORT || 'Not set (will use 5000)'}`);
console.log(`   MONGO_URI: ${process.env.MONGO_URI ? '✅ Set' : '❌ NOT SET'}`);
console.log(`   JWT_SECRET: ${process.env.JWT_SECRET ? '✅ Set' : '❌ NOT SET'}\n`);

// Check dependencies
console.log('2. Dependencies:');
try {
  require('mongoose');
  console.log('   ✅ mongoose');
} catch (e) {
  console.log('   ❌ mongoose - Run: npm install');
}

try {
  require('express');
  console.log('   ✅ express');
} catch (e) {
  console.log('   ❌ express - Run: npm install');
}

try {
  require('jsonwebtoken');
  console.log('   ✅ jsonwebtoken');
} catch (e) {
  console.log('   ❌ jsonwebtoken - Run: npm install');
}

try {
  require('bcryptjs');
  console.log('   ✅ bcryptjs');
} catch (e) {
  console.log('   ❌ bcryptjs - Run: npm install');
}

try {
  require('multer');
  console.log('   ✅ multer');
} catch (e) {
  console.log('   ❌ multer - Run: npm install');
}

console.log('');

// Test MongoDB connection
console.log('3. MongoDB Connection Test:');
const mongoose = require('mongoose');
const uri = process.env.MONGO_URI;

if (!uri) {
  console.log('   ❌ Cannot test - MONGO_URI not set\n');
  console.log('═══════════════════════════════════════════════════\n');
  process.exit(1);
}

mongoose.connect(uri, { 
  serverSelectionTimeoutMS: 5000 
})
  .then(() => {
    console.log('   ✅ MongoDB connection successful!');
    mongoose.connection.close();
    console.log('\n═══════════════════════════════════════════════════');
    console.log('✅ All checks passed! Ready to start server.');
    console.log('   Run: npm start or npm run dev\n');
  })
  .catch((err) => {
    console.log('   ❌ MongoDB connection failed!');
    console.log(`   Error: ${err.message}\n`);
    console.log('💡 Solutions:');
    console.log('   - Make sure MongoDB is running locally');
    console.log('   - Or check your MongoDB Atlas connection string');
    console.log('   - Verify MONGO_URI in .env file\n');
    console.log('═══════════════════════════════════════════════════\n');
    process.exit(1);
  });

