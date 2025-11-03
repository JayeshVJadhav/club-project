# Fix react-toastify Import Error

## Issue
Vite cannot resolve `react-toastify` import even though it's installed.

## Solution

### Option 1: Restart Dev Server (Most Common Fix)
1. Stop the dev server (Ctrl+C)
2. Clear Vite cache:
   ```bash
   rm -rf node_modules/.vite
   # Or on Windows:
   Remove-Item -Recurse -Force node_modules\.vite
   ```
3. Restart dev server:
   ```bash
   npm run dev
   ```

### Option 2: Full Reinstall
If restart doesn't work:
```bash
# Delete cache and reinstall
Remove-Item -Recurse -Force node_modules\.vite
npm install
npm run dev
```

### Option 3: Verify Installation
Check if package is installed:
```bash
npm list react-toastify
```

Should show: `react-toastify@11.0.5` (or similar)

## Why This Happens
Vite caches module resolutions for performance. When a package is installed while the dev server is running, the cache may not update immediately.

## Verification
After restart, the error should disappear and toasts should work:
- Success notifications ✅
- Error notifications ❌
- Info notifications ℹ️

