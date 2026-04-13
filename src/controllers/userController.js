const User = require('../models/User');
const { sendResponse } = require('../../utils/response');

/**
 * GET /api/users
 * Returns all registered users (passwords excluded).
 */
function getAll(req, res) {
  const users = User.findAll();
  return sendResponse(res, 200, 'Users retrieved', users);
}

module.exports = { getAll };
