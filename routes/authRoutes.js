const express = require('express');
const { registerUser, loginUser } = require('../controller/authController');

const router = express.Router();

// Register a new user
router.post('/signup', registerUser);

// Login an existing user
router.post('/login', loginUser);

module.exports = router;