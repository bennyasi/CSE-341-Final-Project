// config/database.js
const { MongoClient } = require('mongodb');
require('dotenv').config();
const getAll = async (req, res) => {
  try {
    const db = getDatabase();
    const movies = await db.collection('movies').find().toArray();
    res.status(200).json(movies);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


let client;
let db;

const connectDB = async () => {
  if (db) return db; // already connected

  try {
    client = new MongoClient(process.env.MONGODB_URI);
    await client.connect();
    console.log('✅ Connected to MongoDB');

    // Use DB_NAME if provided, otherwise default from URI
    db = process.env.DB_NAME ? client.db(process.env.DB_NAME) : client.db();
    return db;
  } catch (err) {
    console.error('❌ Failed to connect to MongoDB:', err.message);
    process.exit(1);
  }
};

const getDatabase = () => {
  if (!db) {
    throw new Error('Database not initialized. Call connectDB first.');
  }
  return db;
};

module.exports = { connectDB, getDatabase };
