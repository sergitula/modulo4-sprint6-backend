const express = require('express');
const router = express.Router();
const {
    getMovies,
    getMovieById,
    createMovie,
    updateMovie,
    deleteMovie,
    syncMovies,
} = require('../controllers/movieController');
const { authenticateToken, hasPermission } = require('../middleware/authMiddleware');

router.get('/', authenticateToken, hasPermission('read:movies'), getMovies);
router.get('/:id', authenticateToken, hasPermission('read:movies'), getMovieById);
router.post('/', authenticateToken, hasPermission('create:movies'), createMovie);
router.put('/:id', authenticateToken, hasPermission('update:movies'), updateMovie);
router.delete('/:id', authenticateToken, hasPermission('delete:movies'), deleteMovie);
router.post('/sync', authenticateToken, hasPermission('delete:movies'), syncMovies);
module.exports = router;