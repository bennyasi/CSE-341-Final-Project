const express = require('express');
const router = express.Router();

// SAMPLE ROUTES — Replace with your real logic

router.get('/', (req, res) => {
  res.status(200).json({ message: "Get all categories" });
});

router.post('/', (req, res) => {
  res.status(201).json({ message: "Category created" });
});

module.exports = router;
