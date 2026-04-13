const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../../config/env');
const { sendResponse } = require('../../utils/response');

/**
 * Express middleware that validates the Bearer JWT in the Authorization header.
 * Attaches the decoded payload to req.user on success.
 */
function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return sendResponse(res, 401, 'Missing or invalid Authorization header');
  }

  const token = authHeader.slice(7);
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return sendResponse(res, 401, 'Token invalid or expired');
  }
}

module.exports = authenticate;
