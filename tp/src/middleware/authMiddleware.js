const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // "Bearer <token>"

    if (!token) {
        return res.status(401).json({ message: 'Token no proporcionado' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(403).json({ message: 'Token inválido o expirado' });
    }
};

exports.hasPermission = (requiredPermission) => {
    return async (req, res, next) => {
        try {
            if (!req.user) {
                return res.status(401).json({ message: 'No autenticado' });
            }

            const user = await User.findById(req.user.id).populate({
                path: 'role',
                populate: { path: 'permissions' },
            });

            if (!user || !user.role) {
                return res.status(403).json({ message: 'Rol no encontrado' });
            }

            const allowed = user.role.permissions.some(
                (permission) => permission.name === requiredPermission
            );

            if (!allowed) {
                return res.status(403).json({ message: 'No tienes permiso para realizar esta acción' });
            }

            next();
        } catch (error) {
            next(error);
        }
    };
};