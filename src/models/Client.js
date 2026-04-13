const { v4: uuidv4 } = require('uuid');
const db = require('../../config/db');

const Client = {
  /**
   * Creates and persists a new client.
   * @param {{ name: string, email: string, phone?: string, company?: string }} data
   * @returns {object} Created client
   */
  create({ name, email, phone = '', company = '' }) {
    const client = {
      id: uuidv4(),
      name,
      email: email.toLowerCase(),
      phone,
      company,
      createdAt: new Date().toISOString(),
    };
    db.clients.push(client);
    return client;
  },

  /**
   * Returns all clients, optionally filtered by a search term.
   * Matches against name, email, or company fields (case-insensitive).
   * @param {string} [search]
   * @returns {object[]}
   */
  findAll(search = '') {
    if (!search) return [...db.clients];
    const term = search.toLowerCase();
    return db.clients.filter(
      (c) =>
        c.name.toLowerCase().includes(term) ||
        c.email.toLowerCase().includes(term) ||
        c.company.toLowerCase().includes(term)
    );
  },

  /**
   * Finds a client by id.
   * @param {string} id
   * @returns {object|undefined}
   */
  findById(id) {
    return db.clients.find((c) => c.id === id);
  },

  /**
   * Updates allowed fields of an existing client.
   * @param {string} id
   * @param {{ name?: string, email?: string, phone?: string, company?: string }} updates
   * @returns {object|null} Updated client or null if not found
   */
  update(id, updates) {
    const idx = db.clients.findIndex((c) => c.id === id);
    if (idx === -1) return null;
    const allowed = ['name', 'email', 'phone', 'company'];
    allowed.forEach((key) => {
      if (updates[key] !== undefined) {
        db.clients[idx][key] =
          key === 'email' ? updates[key].toLowerCase() : updates[key];
      }
    });
    return db.clients[idx];
  },

  /**
   * Deletes a client by id.
   * @param {string} id
   * @returns {boolean} True if deleted, false if not found
   */
  delete(id) {
    const idx = db.clients.findIndex((c) => c.id === id);
    if (idx === -1) return false;
    db.clients.splice(idx, 1);
    return true;
  },
};

module.exports = Client;
