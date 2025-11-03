# Backend Setup Guide

## Issues Fixed

### 1. ✅ Missing Dependencies
- Added `bcryptjs` - for password hashing
- Added `jsonwebtoken` - for JWT authentication
- Added `multer` - for file uploads
- Moved `nodemon` to devDependencies (only needed for development)

### 2. ✅ Removed Unnecessary Dependency
- Removed `mongod` package (not needed - MongoDB runs separately)

### 3. ✅ Added Development Script
- Added `npm run dev` script for development with auto-reload

### 4. ✅ Environment Variables
- Created `.env.example` file with required variables
- Server validates JWT_SECRET and MONGO_URI before starting

### 5. ✅ File Structure
- Created `.gitkeep` in uploads directory to preserve folder structure

## Setup Instructions

### Step 1: Install Dependencies
```bash
cd BACKEND
npm install
```

### Step 2: Set Up Environment Variables
Create a `.env` file in the BACKEND directory:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/club-db
JWT_SECRET=your-secret-key-here
```

**Generate a secure JWT_SECRET:**
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### Step 3: Set Up MongoDB
Ensure MongoDB is running:
- **Local MongoDB**: Install and start MongoDB service
- **MongoDB Atlas**: Use connection string in MONGO_URI

### Step 4: Run the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

## API Endpoints

### Authentication (`/api/auth`)
- `POST /api/auth/register/club` - Register a club
- `POST /api/auth/register/student` - Register a student
- `POST /api/auth/login` - Login (requires email, password, role)
- `GET /api/auth/me` - Get current user (protected)

### Clubs (`/api/clubs`)
- `GET /api/clubs/me` - Get club profile (club only)
- `PUT /api/clubs/me` - Update club profile (club only)
- `GET /api/clubs/me/events` - Get club's events (club only)

### Students (`/api/students`)
- `GET /api/students/me` - Get student profile (student only)
- `PUT /api/students/me` - Update student profile (student only)
- `GET /api/students/me/events` - Get student's registered events (student only)

### Events (`/api/events`)
- `GET /api/events` - Get all events (public, supports query params: q, club, from, to, page, limit)
- `GET /api/events/:id` - Get event details (public)
- `POST /api/events` - Create event (club only, accepts banner file)
- `PUT /api/events/:id` - Update event (club only, accepts banner file)
- `DELETE /api/events/:id` - Delete event (club only)
- `POST /api/events/:id/register` - Register for event (student only)
- `POST /api/events/:id/cancel` - Cancel registration (student only)

### Health Check
- `GET /api/ping` - Server health check

## Authentication

All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## File Uploads

- Banner images are uploaded to `/uploads` directory
- Supported formats: jpeg, jpg, png, webp
- Maximum file size: 5MB
- Files are accessible at `/uploads/<filename>`

## Notes

- Ensure MongoDB is running before starting the server
- The server will exit if JWT_SECRET or MONGO_URI is not set
- Uploads directory is automatically created if it doesn't exist
- CORS is enabled for all origins (configure in production)

