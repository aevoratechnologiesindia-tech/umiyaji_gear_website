// Bootstrap file for Hostinger Node.js App Manager
// This file runs the backend server.js which serves both API and static frontend files.

// Use dynamic import because backend/src/server.js is an ES Module ("type": "module")
import('./backend/src/server.js').catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
