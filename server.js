const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const API_PREFIX = '/api';

// Security middleware
app.use(helmet({
  contentSecurityPolicy: false, // Allow inline scripts for SPA
  crossOriginEmbedderPolicy: false
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 1000, // limit each IP to 1000 requests per windowMs
  message: { error: 'Too many requests, please try again later' }
});
app.use(limiter);

// Stricter rate limit for auth
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { error: 'Too many login attempts, please try again later' }
});

// CORS
app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  credentials: true
}));

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Static files for uploads
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString(), version: '1.0.0' });
});

// Routes
app.use(API_PREFIX + '/auth', authLimiter, require('./routes/auth'));
app.use(API_PREFIX + '/patients', require('./routes/patients'));
app.use(API_PREFIX + '/comments', require('./routes/comments'));
app.use(API_PREFIX + '/documents', require('./routes/documents'));
app.use(API_PREFIX + '/measurements', require('./routes/measurements'));
app.use(API_PREFIX + '/partners', require('./routes/partners'));
app.use(API_PREFIX + '/campaigns', require('./routes/campaigns'));
app.use(API_PREFIX + '/users', require('./routes/users'));
app.use(API_PREFIX + '/settings', require('./routes/settings'));
app.use(API_PREFIX + '/audit', require('./routes/audit'));

// Seed data endpoint (for initial setup)
app.post(API_PREFIX + '/seed', async (req, res) => {
  const seedData = require('./seed');
  try {
    await seedData();
    res.json({ success: true, message: 'Database seeded successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

app.listen(PORT, () => {
  console.log('╔════════════════════════════════════════════════════╗');
  console.log('║  Foundation Patient CRM Backend                    ║');
  console.log('║  Server running on port ' + PORT + '                    ║');
  console.log('║  API: http://localhost:' + PORT + '/api                  ║');
  console.log('╚════════════════════════════════════════════════════╝');
});

module.exports = app;