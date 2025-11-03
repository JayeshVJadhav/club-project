# Backend Pre-Run Checklist & Updates

## ✅ Updates Completed

### 1. **Package Dependencies** ✅
- [x] Added missing `bcryptjs` (v2.4.3) for password hashing
- [x] Added missing `jsonwebtoken` (v9.0.2) for JWT authentication  
- [x] Added missing `multer` (v1.4.5-lts.1) for file uploads
- [x] Removed unnecessary `mongod` package
- [x] Moved `nodemon` to devDependencies
- [x] Added `npm run dev` script for development

### 2. **Environment Configuration** ✅
- [x] Created `.env.example` file template
- [x] Server validates required env vars (JWT_SECRET, MONGO_URI) on startup
- [x] `.gitignore` already properly configured

### 3. **File Structure** ✅
- [x] Created `.gitkeep` in uploads directory
- [x] All necessary directories exist

### 4. **Code Review** ✅
- [x] All models properly defined (Club, Student, Event)
- [x] Authentication middleware correctly implemented
- [x] Upload middleware configured with proper file filtering
- [x] Route handlers properly protected with role-based access
- [x] Error handling middleware in place
- [x] CORS configured (currently open - consider restricting in production)

## 🔧 Required Actions Before Running

### 1. Install Dependencies
```bash
cd BACKEND
npm install
```

### 2. Create .env File
Create a `.env` file in the BACKEND directory with:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/club-db
JWT_SECRET=<generate-a-secure-random-string>
```

**Generate JWT_SECRET:**
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### 3. Start MongoDB
- **Local**: Ensure MongoDB service is running
- **Atlas**: Update MONGO_URI with your connection string

### 4. Run the Server
```bash
npm run dev    # Development (with auto-reload)
# or
npm start      # Production
```

## ⚠️ Production Recommendations

1. **CORS Configuration**: Currently allows all origins. Restrict in production:
   ```js
   app.use(cors({
     origin: process.env.FRONTEND_URL || 'http://localhost:3000',
     credentials: true
   }));
   ```

2. **Rate Limiting**: Consider adding rate limiting for API endpoints

3. **Input Validation**: Add more comprehensive validation using express-validator

4. **Error Logging**: Consider adding a proper logging solution (e.g., Winston)

5. **File Upload Security**: 
   - Consider adding virus scanning
   - Implement file storage limits
   - Use cloud storage (AWS S3, Cloudinary) for production

6. **Database Indexes**: Add indexes for frequently queried fields:
   - Email fields (already unique)
   - Event dates
   - Club/Student references

## 📋 Test Checklist

After setup, test these endpoints:
- [ ] Health check: `GET /api/ping`
- [ ] Register club: `POST /api/auth/register/club`
- [ ] Register student: `POST /api/auth/register/student`
- [ ] Login: `POST /api/auth/login`
- [ ] Get profile: `GET /api/auth/me` (with token)
- [ ] Create event: `POST /api/events` (as club)
- [ ] List events: `GET /api/events`
- [ ] Register for event: `POST /api/events/:id/register` (as student)

## 📝 Notes

- All passwords are hashed using bcryptjs
- JWT tokens expire after 7 days
- File uploads limited to 5MB
- Supported image formats: jpeg, jpg, png, webp
- Server exits on missing critical environment variables
- MongoDB connection auto-retries on failure (default behavior)

