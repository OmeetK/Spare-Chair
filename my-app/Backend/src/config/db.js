const mongoose = require('mongoose');

async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI is missing from .env');
  if (uri.includes('<db_password>')) {
    throw new Error('Replace <db_password> in .env with your Atlas database password');
  }

  await mongoose.connect(uri, { dbName: process.env.DB_NAME || 'library_tracker' });
  console.log(`MongoDB connected (database: ${mongoose.connection.name})`);
}

module.exports = connectDB;
