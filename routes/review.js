// routes/review.js
const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/review');

// CRUD routes for reviews/movies
router.get('/', reviewController.getAll);
router.get('/:id', reviewController.getById);
router.post('/', reviewController.create);
router.put('/:id', reviewController.update);
router.delete('/:id', reviewController.remove);

module.exports = router;

