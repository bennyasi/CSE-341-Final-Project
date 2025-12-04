const express = require('express');
const router = express.Router();
const passport = require('passport');

// API routes
router.use('/categories', require('./categoryRoute'));
router.use('/movies', require('./movie'));
router.use('/reviews', require('./reviews'));
router.use('/users', require('./users'));

// Google OAuth Login
router.get(
  '/auth/google',
  passport.authenticate('google', { scope: ['profile', 'email'] })
);

// Google OAuth Callback
router.get(
  '/auth/google/callback',
  passport.authenticate('google', { failureRedirect: '/' }),
  (req, res) => {
    // Store user in session
    req.session.user = req.user;
    res.redirect('/api-docs'); // Redirect to Swagger after login
  }
);

// Logout
router.get('/logout', (req, res, next) => {
  req.logout(function (err) {
    if (err) return next(err);

    req.session.user = null;

    req.session.destroy(() => {
      res.clearCookie('connect.sid');
      res.redirect('/');
    });
  });
});

module.exports = router;
