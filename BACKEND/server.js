require('dotenv').config();
const express = require('express');
const path = require('path');
const helmet = require('helmet');
const cors = require('cors');

// Validate required environment variables
if (!process.env.JWT_SECRET) {
  console.error('ERROR: JWT_SECRET is not defined in environment variables');
  process.exit(1);
}
if (!process.env.MONGO_URI) {
  console.error('ERROR: MONGO_URI is not defined in environment variables');
  process.exit(1);
}

const connectDB = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const clubRoutes = require('./routes/clubRoutes');
const studentRoutes = require('./routes/studentRoutes');
const eventRoutes = require('./routes/eventRoutes');

const app = express();

// DB connection will be handled before starting server

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json()); // body parser
app.use(express.urlencoded({ extended: true }));

// Serve uploaded images statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/clubs', clubRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/events', eventRoutes);

// Health check
app.get('/api/ping', (req, res) => res.json({ ok: true, time: new Date() }));

// Generic error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  if (res.headersSent) return next(err);
  res.status(500).json({ message: err.message || 'Server error' });
});

const PORT = process.env.PORT || 5000;

// Only start server after DB connection
console.log('\n🚀 Starting server...\n');

connectDB().then(() => {
  const server = app.listen(PORT, () => {
    console.log('\n═══════════════════════════════════════════════════');
    console.log(`✅ Server running on http://localhost:${PORT}`);
    console.log(`📡 MongoDB: Connected`);
    console.log(`🔗 Health check: http://localhost:${PORT}/api/ping`);
    console.log(`📚 API Routes: http://localhost:${PORT}/api/*`);
    console.log('═══════════════════════════════════════════════════\n');
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`\n❌ Port ${PORT} is already in use!`);
      console.error(`\n💡 Solutions:`);
      console.error(`   1. Kill the process using port ${PORT}:`);
      console.error(`      Windows: netstat -ano | findstr :${PORT}`);
      console.error(`      Then: taskkill /PID <PID> /F`);
      console.error(`   2. Or change PORT in .env to another port (e.g., 5001)\n`);
    } else {
      console.error('\n❌ Server error:', err.message);
    }
    process.exit(1);
  });
}).catch((err) => {
  console.error('\n❌ Failed to start server!');
  console.error('Error:', err.message);
  console.error('\n💡 Make sure MongoDB is running:');
  console.error('   - Local: Start MongoDB service');
  console.error('   - Atlas: Check connection string in .env\n');
  process.exit(1);
});
