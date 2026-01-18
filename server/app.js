const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const session = require('express-session');

const authRoutes = require('./routes/auth');
const shopRoutes = require('./routes/shop');
const webhookRoutes = require('./routes/webhooks');

const createApp = () => {
  const app = express();

  app.set('trust proxy', 1);

  app.use(cors({
    origin: [
      process.env.HOST,
      'http://localhost:3000',
      'https://admin.shopify.com',
      /\.myshopify\.com$/,
    ],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Shopify-Access-Token'],
  }));

  app.use('/api/webhooks', express.raw({ type: 'application/json' }), (req, res, next) => {
    req.rawBody = req.body;
    req.body = JSON.parse(req.body.toString());
    next();
  });

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(cookieParser());

  app.use(session({
    secret: process.env.SESSION_SECRET || 'shopify-post-purchase-secret',
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: process.env.NODE_ENV === 'production',
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000,
      sameSite: 'none',
    },
  }));

  app.use((req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.path}`);
    next();
  });

  app.get('/health', (req, res) => {
    res.json({
      success: true,
      status: 'Server is running',
      timestamp: new Date().toISOString(),
    });
  });

  app.use('/api/auth', authRoutes);
  app.use('/api/shop', shopRoutes);
  app.use('/api/webhooks', webhookRoutes);

  app.get('/', (req, res) => {
    res.json({
      name: 'Shopify Post-Purchase App',
      version: '1.0.0',
      status: 'running',
    });
  });

  app.use((req, res) => {
    res.status(404).json({ success: false, error: 'Endpoint not found' });
  });

  app.use((err, req, res, next) => {
    console.error('Server error:', err);
    res.status(500).json({ success: false, error: 'Internal server error' });
  });

  return app;
};

module.exports = createApp;
