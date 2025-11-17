const express = require('express');
const { registerUser, loginUser, getUserInfo } = require('../controller/authController');
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Register a new user
router.post('/signup', registerUser);

// Login an existing user
router.post('/login', loginUser);

// get user info
router.get('/user', authMiddleware, getUserInfo);

module.exports = router;