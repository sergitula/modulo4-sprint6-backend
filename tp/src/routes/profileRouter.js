const express = require('express');
const router = express.Router();
const profileController = require('../controllers/profileController');
const { authenticateToken } = require('../middleware/authMiddleware');

// Todas las rutas de perfiles requieren estar logueado
router.use(authenticateToken);

// CRUD de perfiles
router.get('/', profileController.getProfiles);
router.get('/:id', profileController.getProfileById);
router.post('/', profileController.createProfile);
router.put('/:id', profileController.updateProfile);
router.delete('/:id', profileController.deleteProfile);

// Watchlist del perfil
router.post('/:id/watchlist/:movieId', profileController.addToWatchlist);
router.delete('/:id/watchlist/:movieId', profileController.removeFromWatchlist);

module.exports = router;