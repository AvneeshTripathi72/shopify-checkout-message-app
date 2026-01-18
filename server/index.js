
require('dotenv').config();

const createApp = require('./app');
const connectDB = require('./config/db');

const PORT = process.env.PORT || 3001;
const NODE_ENV = process.env.NODE_ENV || 'development';


const startServer = async () => {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await connectDB();

    const app = createApp();

    app.listen(PORT, () => {
      console.log('');
      console.log('🚀 ================================');
      console.log('   Shopify Post-Purchase Server');
      console.log('🚀 ================================');
      console.log('');
      console.log(`   Environment: ${NODE_ENV}`);
      console.log(`   Port: ${PORT}`);
      console.log(`   URL: http://localhost:${PORT}`);
      console.log('');
      console.log('📡 Available Endpoints:');
      console.log(`   GET  /health           - Health check`);
      console.log(`   GET  /api/auth         - Start OAuth`);
      console.log(`   GET  /api/auth/callback - OAuth callback`);
      console.log(`   GET  /api/shop/message - Get message`);
      console.log(`   POST /api/shop/message - Save message`);
      console.log(`   POST /api/webhooks     - Webhook handler`);
      console.log('');
      console.log('✅ Server is ready to accept connections');
      console.log('');
    });

    process.on('SIGTERM', gracefulShutdown);
    process.on('SIGINT', gracefulShutdown);

  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};


const gracefulShutdown = () => {
  console.log('');
  console.log('🛑 Shutting down gracefully...');
  console.log('   Closing database connections...');
  
  const mongoose = require('mongoose');
  mongoose.connection.close(false, () => {
    console.log('   MongoDB connection closed.');
    console.log('✅ Server shutdown complete.');
    process.exit(0);
  });

  setTimeout(() => {
    console.error('⚠️ Forcing shutdown...');
    process.exit(1);
  }, 10000);
};

startServer();
