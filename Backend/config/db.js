// db.js
const mongoose = require('mongoose');

// Try to load environment variables if not already loaded
try {
  require('dotenv').config();
} catch (error) {
  console.log('dotenv not available, assuming environment variables are set');
}

const connectDB = async () => {
  try {
    // Check if MONGODB_URI is provided
    const mongoURI = process.env.MONGODB_URI;
  
    if (!mongoURI) {
      console.error('MONGODB_URI is:', mongoURI);
      throw new Error('MONGODB_URI environment variable is required');
    }

    console.log('Attempting to connect to MongoDB...');
    
    const conn = await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log(`📊 Database: ${conn.connection.name}`);
    
    return conn;
  } catch (error) {
    console.error('❌ Database connection error:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;