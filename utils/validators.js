/**
 * Returns true when the string looks like a valid e-mail address.
 * @param {string} email
 * @returns {boolean}
 */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Returns true when the string is at least `min` characters long.
 * @param {string} value
 * @param {number} min
 * @returns {boolean}
 */
function isMinLength(value, min) {
  return typeof value === 'string' && value.length >= min;
}

module.exports = { isValidEmail, isMinLength };
