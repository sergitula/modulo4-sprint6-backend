const profileService = require('../services/profileService');

const getProfiles = async (req, res) => {
    try {
        const userId = req.user.id || req.user._id;
        const profiles = await profileService.getByUser(userId);
        res.status(200).json(profiles);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener los perfiles' });
    }
};

const getProfileById = async (req, res) => {
    try {
        const userId = req.user.id || req.user._id;
        const profile = await profileService.getById(req.params.id, userId);
        if (!profile) {
            return res.status(404).json({ error: 'Perfil no encontrado' });
        }
        res.status(200).json(profile);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener el perfil' });
    }
};

const createProfile = async (req, res) => {
    try {
        const userId = req.user.id || req.user._id;
        if (!req.body.name || req.body.name.trim().length < 2) {
            return res.status(400).json({ error: 'El nombre debe tener al menos 2 caracteres' });
        }
        const profile = await profileService.create(userId, req.body);
        res.status(201).json(profile);
    } catch (error) {
        res.status(400).json({ error: error.message || 'Error al crear el perfil' });
    }
};

const updateProfile = async (req, res) => {
    try {
        const userId = req.user.id || req.user._id;
        const profile = await profileService.update(req.params.id, userId, req.body);
        if (!profile) {
            return res.status(404).json({ error: 'Perfil no encontrado' });
        }
        res.status(200).json(profile);
    } catch (error) {
        res.status(400).json({ error: error.message || 'Error al actualizar el perfil' });
    }
};

const deleteProfile = async (req, res) => {
    try {
        const userId = req.user.id || req.user._id;
        const profile = await profileService.delete(req.params.id, userId);
        if (!profile) {
            return res.status(404).json({ error: 'Perfil no encontrado' });
        }
        res.status(200).json({ message: 'Perfil eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ error: 'Error al eliminar el perfil' });
    }
};

const addToWatchlist = async (req, res) => {
    try {
        const userId = req.user.id || req.user._id;
        const { id, movieId } = req.params;
        const profile = await profileService.addToWatchlist(id, userId, movieId);
        if (!profile) {
            return res.status(404).json({ error: 'Perfil no encontrado' });
        }
        res.status(200).json(profile);
    } catch (error) {
        res.status(500).json({ error: 'Error al agregar a la watchlist' });
    }
};

const removeFromWatchlist = async (req, res) => {
    try {
        const userId = req.user.id || req.user._id;
        const { id, movieId } = req.params;
        const profile = await profileService.removeFromWatchlist(id, userId, movieId);
        if (!profile) {
            return res.status(404).json({ error: 'Perfil no encontrado' });
        }
        res.status(200).json(profile);
    } catch (error) {
        res.status(500).json({ error: 'Error al quitar de la watchlist' });
    }
};

module.exports = {
    getProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile,
    addToWatchlist,
    removeFromWatchlist,
};