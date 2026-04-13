/**
 * Sends a standardised JSON response.
 * @param {import('express').Response} res
 * @param {number} status  HTTP status code
 * @param {string} message Human-readable message
 * @param {*}      data    Payload (optional)
 */
function sendResponse(res, status, message, data = null) {
  const body = { success: status < 400, message };
  if (data !== null) body.data = data;
  return res.status(status).json(body);
}

module.exports = { sendResponse };
