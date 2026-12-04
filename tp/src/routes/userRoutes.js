const express = require('express');
const router = express.Router();
const {
    getUsers,
    getUserById,
    updateUser,
    deleteUser,
} = require('../controllers/userController');
const { authenticateToken, hasPermission } = require('../middleware/authMiddleware');

// Solo administradores pueden gestionar usuarios
router.get('/', authenticateToken, hasPermission('delete:movies'), getUsers);
router.get('/:id', authenticateToken, hasPermission('delete:movies'), getUserById);
router.put('/:id', authenticateToken, hasPermission('delete:movies'), updateUser);
router.delete('/:id', authenticateToken, hasPermission('delete:movies'), deleteUser);

module.exports = router;