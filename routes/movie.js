// routes/movie.js
const express = require('express');
const router = express.Router();
const movies = require('../controllers/movies');

// GET all movies
router.get('/', movies.getAll);

// GET a single movie by ID
router.get('/:id', movies.getSingle);

// CREATE a new movie
router.post('/', movies.createMovie);

// UPDATE a movie by ID
router.put('/:id', movies.updateMovie);

// DELETE a movie by ID
router.delete('/:id', movies.deleteMovie);

module.exports = router;
