const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcryptjs');
const db = require('../../config/db');

const SALT_ROUNDS = 10;

const User = {
  /**
   * Creates and persists a new user.
   * @param {{ name: string, email: string, password: string, role?: string }} data
   * @returns {Promise<object>} Created user (without password)
   */
  async create({ name, email, password, role = 'user' }) {
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
    const user = {
      id: uuidv4(),
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      role,
      createdAt: new Date().toISOString(),
    };
    db.users.push(user);
    return User._sanitize(user);
  },

  /**
   * Finds a user by e-mail (returns the full record including hashed password).
   * @param {string} email
   * @returns {object|undefined}
   */
  findByEmail(email) {
    return db.users.find((u) => u.email === email.toLowerCase());
  },

  /**
   * Finds a user by id.
   * @param {string} id
   * @returns {object|undefined}
   */
  findById(id) {
    const user = db.users.find((u) => u.id === id);
    return user ? User._sanitize(user) : undefined;
  },

  /**
   * Returns all users (without passwords).
   * @returns {object[]}
   */
  findAll() {
    return db.users.map(User._sanitize);
  },

  /**
   * Removes password from a user object before returning it.
   * @param {object} user
   * @returns {object}
   */
  _sanitize({ password, ...rest }) {
    return rest;
  },
};

module.exports = User;
