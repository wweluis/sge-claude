const Client = require('../models/Client');
const { sendResponse } = require('../../utils/response');
const { isValidEmail } = require('../../utils/validators');

/**
 * GET /api/clients
 * Returns all clients. Accepts optional ?search= query param.
 */
function getAll(req, res) {
  const clients = Client.findAll(req.query.search);
  return sendResponse(res, 200, 'Clients retrieved', clients);
}

/**
 * GET /api/clients/:id
 * Returns a single client by id.
 */
function getById(req, res) {
  const client = Client.findById(req.params.id);
  if (!client) return sendResponse(res, 404, 'Client not found');
  return sendResponse(res, 200, 'Client retrieved', client);
}

/**
 * POST /api/clients
 * Creates a new client.
 */
function create(req, res) {
  const { name, email, phone, company } = req.body;

  if (!name || !email) {
    return sendResponse(res, 400, 'name and email are required');
  }
  if (!isValidEmail(email)) {
    return sendResponse(res, 400, 'Invalid email format');
  }

  const client = Client.create({ name, email, phone, company });
  return sendResponse(res, 201, 'Client created', client);
}

/**
 * PUT /api/clients/:id
 * Updates an existing client.
 */
function update(req, res) {
  const { email } = req.body;
  if (email && !isValidEmail(email)) {
    return sendResponse(res, 400, 'Invalid email format');
  }

  const client = Client.update(req.params.id, req.body);
  if (!client) return sendResponse(res, 404, 'Client not found');
  return sendResponse(res, 200, 'Client updated', client);
}

/**
 * DELETE /api/clients/:id
 * Deletes a client.
 */
function remove(req, res) {
  const deleted = Client.delete(req.params.id);
  if (!deleted) return sendResponse(res, 404, 'Client not found');
  return sendResponse(res, 200, 'Client deleted');
}

module.exports = { getAll, getById, create, update, remove };
