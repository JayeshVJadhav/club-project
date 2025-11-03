# Troubleshooting Guide

## Problem: No Output When Running Server

### Common Issues & Solutions

### 1. **MongoDB Not Running** (Most Common)
**Symptoms:** Server hangs or exits silently

**Solution:**
- **Local MongoDB**: 
  ```bash
  # Windows - Start MongoDB service
  net start MongoDB
  
  # Or check if MongoDB is running
  tasklist | findstr mongod
  ```

- **MongoDB Atlas**: 
  - Check your connection string in `.env`
  - Verify IP whitelist in Atlas dashboard
  - Check username/password

**Test MongoDB connection:**
```bash
# If MongoDB is installed locally
mongo --version

# Test connection
mongosh "mongodb://localhost:27017"
```

### 2. **Missing Environment Variables**
**Solution:** Make sure `.env` file exists with:
```env
MONGO_URI=mongodb://localhost:27017/club_management
JWT_SECRET=your_jwt_secret_here
PORT=5000
```

### 3. **Port Already in Use**
**Symptoms:** Error about port 5000 being in use

**Solution:**
```bash
# Windows - Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID)
taskkill /PID <process_id> /F

# Or change PORT in .env to another port (e.g., 5001)
```

### 4. **Dependencies Not Installed**
**Symptoms:** Module not found errors

**Solution:**
```bash
cd BACKEND
npm install
```

### 5. **Node Version Issues**
**Symptoms:** Syntax errors or module compatibility issues

**Solution:**
```bash
# Check Node version (should be 14+)
node --version

# If needed, update Node.js
# Download from nodejs.org
```

## Quick Diagnosis Steps

1. **Check if MongoDB is running:**
   ```bash
   # Windows
   net start | findstr MongoDB
   ```

2. **Test server with verbose logging:**
   ```bash
   cd BACKEND
   node server.js
   ```
   
   You should see:
   ```
   🚀 Starting server...
   
   ✅ MongoDB connected successfully
   
   ═══════════════════════════════════════════════════
   ✅ Server running on http://localhost:5000
   📡 MongoDB: Connected
   🔗 Health check: http://localhost:5000/api/ping
   📚 API Routes: http://localhost:5000/api/*
   ═══════════════════════════════════════════════════
   ```

3. **Test connection manually:**
   ```bash
   # Check MongoDB connection
   mongosh "mongodb://localhost:27017/club_management"
   ```

4. **Check environment variables:**
   ```bash
   cd BACKEND
   type .env
   ```

## Still Not Working?

1. **Check for error logs** in the terminal
2. **Verify MongoDB service status**
3. **Try using MongoDB Atlas** (cloud) instead of local
4. **Check firewall settings** (Windows Firewall may block MongoDB)
5. **Restart your terminal/IDE**

## Getting Help

When asking for help, provide:
- Operating System (Windows/Mac/Linux)
- Node.js version (`node --version`)
- MongoDB version or if using Atlas
- Full error message from terminal
- Contents of `.env` (without sensitive data)

