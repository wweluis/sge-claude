const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { sendResponse } = require('../../utils/response');
const { isValidEmail, isMinLength } = require('../../utils/validators');
const { JWT_SECRET, JWT_EXPIRES_IN } = require('../../config/env');

/**
 * POST /api/auth/register
 * Registers a new user account.
 */
async function register(req, res) {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return sendResponse(res, 400, 'name, email and password are required');
    }
    if (!isValidEmail(email)) {
      return sendResponse(res, 400, 'Invalid email format');
    }
    if (!isMinLength(password, 6)) {
      return sendResponse(res, 400, 'Password must be at least 6 characters');
    }
    if (User.findByEmail(email)) {
      return sendResponse(res, 409, 'Email already in use');
    }

    const user = await User.create({ name, email, password });
    return sendResponse(res, 201, 'User registered successfully', user);
  } catch (err) {
    return sendResponse(res, 500, 'Internal server error');
  }
}

/**
 * POST /api/auth/login
 * Authenticates a user and returns a JWT.
 */
async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return sendResponse(res, 400, 'email and password are required');
    }

    const user = User.findByEmail(email);
    if (!user) {
      return sendResponse(res, 401, 'Invalid credentials');
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return sendResponse(res, 401, 'Invalid credentials');
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    return sendResponse(res, 200, 'Login successful', { token });
  } catch (err) {
    return sendResponse(res, 500, 'Internal server error');
  }
}

module.exports = { register, login };
