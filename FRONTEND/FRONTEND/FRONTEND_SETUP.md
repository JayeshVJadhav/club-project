# Frontend Setup Guide

## Issues Fixed

### 1. ✅ Fixed index.html
- Changed reference from `/src/main.tsx` to `/src/main.jsx`

### 2. ✅ Added Missing Dependencies
- `react-router-dom` - for routing
- `axios` - for API calls
- `react-toastify` - for notifications

### 3. ✅ Configured Vite
- Added proxy for API calls
- Set default port to 3000

## Setup Instructions

### Step 1: Install Dependencies
```bash
cd FRONTEND/FRONTEND
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

### Step 3: Verify Backend Connection
- Make sure backend is running on `http://localhost:5000`
- The frontend is configured to connect to the backend automatically

## API Configuration

The frontend is configured to connect to the backend via:
- **Direct URL**: `http://localhost:5000/api` (default)
- **Proxy**: Vite proxy is configured to forward `/api` requests

If you need to change the API URL:
1. Create a `.env` file in `FRONTEND/FRONTEND/`:
   ```
   VITE_API_URL=http://localhost:5000/api
   ```
2. Or update the proxy target in `vite.config.ts`

## Project Structure

```
src/
├── api/              # API service files
├── components/       # Reusable components
├── context/          # React Context providers
├── hooks/           # Custom React hooks
├── pages/           # Page components
│   ├── Auth/        # Authentication pages
│   ├── Dashboard/   # Dashboard pages
│   ├── Events/      # Event pages
│   └── Profile/     # Profile pages
└── router/          # Routing configuration
```

## Available Routes

### Public Routes
- `/` - Home page
- `/login` - Login page
- `/register/club` - Club registration
- `/register/student` - Student registration
- `/events` - All events
- `/events/:id` - Event details

### Protected Routes (Club Only)
- `/dashboard/club` - Club dashboard
- `/events/add` - Add new event
- `/profile/club` - Club profile

### Protected Routes (Student Only)
- `/dashboard/student` - Student dashboard
- `/profile/student` - Student profile

## Troubleshooting

### Port 3000 Already in Use
```bash
# Change port in vite.config.ts or use:
npm run dev -- --port 3001
```

### API Connection Issues
- Verify backend is running: `http://localhost:5000/api/ping`
- Check browser console for CORS errors
- Verify axiosInstance.js has correct baseURL

### Module Not Found Errors
- Run `npm install` again
- Delete `node_modules` and `package-lock.json`, then reinstall

