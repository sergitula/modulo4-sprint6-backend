const movieService = require('../services/movieService');
const { syncMoviesFromAPI } = require('../services/movieSyncService');


exports.getMovies = async (req, res) => {
    try {
        const { page, limit, search, genre, ageRating } = req.query;
        const result = await movieService.getAll({ page, limit, search, genre, ageRating });
        res.status(200).json(result);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al obtener las películas' });
    }
};


exports.getMovieById = async (req, res) => {
    try {
        const movie = await movieService.getById(req.params.id);
        if (!movie) return res.status(404).json({ message: 'Película no encontrada' });
        res.json(movie);
    } catch (error) {
        res.status(400).json({ message: 'ID inválido o error al buscar', error: error.message });
    }
};

exports.createMovie = async (req, res) => {
    try {
        const newMovie = await movieService.create(req.body);
        res.status(201).json(newMovie);
    } catch (error) {
        res.status(400).json({ message: 'Error al crear la película', error: error.message });
    }
};

exports.updateMovie = async (req, res) => {
    try {
        const updatedMovie = await movieService.update(req.params.id, req.body);
        if (!updatedMovie) return res.status(404).json({ message: 'Película no encontrada' });
        res.json(updatedMovie);
    } catch (error) {
        res.status(400).json({ message: 'Error al actualizar la película', error: error.message });
    }
};

exports.deleteMovie = async (req, res) => {
    try {
        const deletedMovie = await movieService.delete(req.params.id);
        if (!deletedMovie) return res.status(404).json({ message: 'Película no encontrada' });
        res.json({ message: 'Película eliminada correctamente' });
    } catch (error) {
        res.status(400).json({ message: 'Error al eliminar la película', error: error.message });
    }
};


exports.syncMovies = async (req, res) => {
    try {
        const summary = await syncMoviesFromAPI();
        res.status(200).json({
            message: `Sincronización completada: ${summary.inserted} películas nuevas agregadas.`,
            ...summary,
        });
    } catch (error) {
        console.error('Error en sincronización:', error.message);
        res.status(500).json({ error: 'No se pudo sincronizar el catálogo.' });
    }
};

