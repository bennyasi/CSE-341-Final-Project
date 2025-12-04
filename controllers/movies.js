// controllers/movies.js
const { ObjectId } = require('mongodb');
const mongodb = require('../config/database');

const getAll = async (req, res) => { /* ... */ };
const getSingle = async (req, res) => { /* ... */ };
const createMovie = async (req, res) => { /* ... */ };
const updateMovie = async (req, res) => { /* ... */ };
const deleteMovie = async (req, res) => { /* ... */ };

module.exports = { getAll, getSingle, createMovie, updateMovie, deleteMovie };
