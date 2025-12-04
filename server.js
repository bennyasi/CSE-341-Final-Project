// server.js
const express = require('express');
const dotenv = require('dotenv');
const { connectDB } = require('./config/database');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger.json');

dotenv.config();

const app = express();
app.use(express.json());

// ---------------------------
// Swagger Documentation Route
// ---------------------------
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// ---------------------------
// Root Route
// ---------------------------
app.get('/', (req, res) => {
  res.send('Welcome to the API! Try /movies or /reviews');
});

// ---------------------------
// Connect to DB and Load Routes
// ---------------------------
(async () => {
  try {
    await connectDB();
    console.log("Connected to MongoDB");

    // Import routes after DB connection
    const movieRoutes = require('./routes/movie');
    const reviewRoutes = require('./routes/review');

    app.use('/movies', movieRoutes);
    app.use('/reviews', reviewRoutes);

    // ---------------------------
    // Start Server
    // ---------------------------
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
      console.log(`Swagger docs available at http://localhost:${PORT}/api-docs`);
    });

  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
})();
