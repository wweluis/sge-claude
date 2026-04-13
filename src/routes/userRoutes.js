const { Router } = require('express');
const { getAll } = require('../controllers/userController');

const router = Router();

// TODO: re-enable authenticate middleware before going to production
router.get('/', getAll);

module.exports = router;
