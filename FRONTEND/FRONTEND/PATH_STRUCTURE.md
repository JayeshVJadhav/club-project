# Path Structure Guide

## Folder Structure

```
FRONTEND/
└── FRONTEND/              ← Actual frontend project (nested structure)
    ├── src/
    │   ├── api/          ← API service files
    │   ├── components/   ← Reusable components
    │   ├── context/      ← React Context providers
    │   ├── hooks/        ← Custom hooks
    │   ├── pages/        ← Page components
    │   └── router/       ← Routing configuration
    ├── package.json
    ├── vite.config.ts
    └── .env              ← Environment variables
```

## Path Configuration

### 1. **API Paths**
- **Axios Instance**: `src/api/axiosInstance.js`
  - Base URL: `/api` (uses Vite proxy in dev)
  - Proxy config: `/api` → `http://localhost:5000`
  
- **API Calls Flow**:
  ```
  Frontend: axios.get('/auth/login')
  ↓ baseURL: '/api'
  → /api/auth/login
  ↓ Vite proxy
  → http://localhost:5000/api/auth/login
  ↓ Backend route
  → /api/auth routes
  ```

### 2. **Import Paths**
All imports use relative paths:
- `'./filename'` - Same directory
- `'../filename'` - Parent directory
- `'../../filename'` - Two levels up

Example from `Login.jsx`:
```jsx
import axios from '../../api/axiosInstance';  // From src/pages/Auth/
```

### 3. **Environment Variables**
- **Location**: `FRONTEND/FRONTEND/.env`
- **Variable**: `VITE_API_URL=http://localhost:5000/api`
- **Fallback**: `/api` (uses proxy in dev mode)

## Key Files & Their Paths

### API Configuration
- `src/api/axiosInstance.js` - Base axios config
- `src/api/authAPI.js` - Authentication endpoints
- `src/api/clubAPI.js` - Club endpoints
- `src/api/eventAPI.js` - Event endpoints
- `src/api/studentAPI.js` - Student endpoints

### Context & State
- `src/context/AuthContext.jsx` - Auth state management
- `src/context/EventContext.jsx` - Event state management

### Routing
- `src/router/AppRouter.jsx` - Route definitions
- `src/components/ProtectedRoute.jsx` - Route protection

## Working Directory

**Always work from**: `FRONTEND/FRONTEND/` directory

```bash
cd FRONTEND/FRONTEND
npm install
npm run dev
```

## API Endpoint Examples

All API calls from frontend:
```javascript
// Auth
axios.post('/auth/login', data)
axios.get('/auth/me')

// Clubs
axios.get('/clubs/me')
axios.put('/clubs/me', data)

// Events
axios.get('/events')
axios.post('/events', formData)

// Students
axios.get('/students/me')
```

These are automatically prefixed with `/api` by axiosInstance.

## Troubleshooting Path Issues

1. **Import Errors**: Check relative path depth
   - `../` = up 1 level
   - `../../` = up 2 levels

2. **API Not Working**: 
   - Verify backend is running on port 5000
   - Check browser Network tab for request URL
   - Verify proxy is working in vite.config.ts

3. **Environment Variables**:
   - Must be in `FRONTEND/FRONTEND/.env`
   - Must start with `VITE_` prefix
   - Restart dev server after changes

