// controllers/review.js
const { ObjectId } = require('mongodb');
const { getDatabase } = require('../config/database'); // ✅ correct path

// GET ALL MOVIES
const getAll = async (req, res) => {
  try {
    const db = getDatabase();
    const movies = await db.collection('movies').find().toArray();
    res.status(200).json(movies);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET ONE MOVIE BY ID
const getById = async (req, res) => {
  try {
    const db = getDatabase();
    const movie = await db
      .collection('movies')
      .findOne({ _id: new ObjectId(req.params.id) });

    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }
    res.status(200).json(movie);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// CREATE A MOVIE
const create = async (req, res) => {
  try {
    const db = getDatabase();
    const result = await db.collection('movies').insertOne(req.body);
    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPDATE A MOVIE
const update = async (req, res) => {
  try {
    const db = getDatabase();
    const result = await db
      .collection('movies')
      .updateOne({ _id: new ObjectId(req.params.id) }, { $set: req.body });

    if (result.matchedCount === 0) {
      return res.status(404).json({ message: 'Movie not found' });
    }
    res.status(200).json({ message: 'Movie updated successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE A MOVIE
const remove = async (req, res) => {
  try {
    const db = getDatabase();
    const result = await db
      .collection('movies')
      .deleteOne({ _id: new ObjectId(req.params.id) });

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: 'Movie not found' });
    }
    res.status(200).json({ message: 'Movie deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};
