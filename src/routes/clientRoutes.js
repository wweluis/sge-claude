const { Router } = require('express');
const { getAll, getById, create, update, remove } = require('../controllers/clientController');
const authenticate = require('../middleware/authenticate');

const router = Router();

// All client routes require a valid JWT
router.use(authenticate);

router.get('/', getAll);
router.get('/:id', getById);
router.post('/', create);
router.put('/:id', update);
router.delete('/:id', remove);

module.exports = router;
