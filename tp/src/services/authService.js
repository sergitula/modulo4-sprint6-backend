const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Role = require('../models/Role');

class AuthService {
    async register(userData) {
        const { username, email, password } = userData;

        const existingUser = await User.findOne({
            $or: [{ email }, { username }],
        });

        if (existingUser) {
            throw new Error('El usuario o email ya existe');
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const defaultRole = await Role.findOne({ name: 'user' }).populate('permissions');
        if (!defaultRole) {
            throw new Error('Rol por defecto no encontrado. Ejecutá el seed primero.');
        }

        const user = new User({
            username,
            email,
            password: hashedPassword,
            role: defaultRole._id,
        });

        await user.save();

        // Populamos rol y permisos para el token y la respuesta
        const populatedUser = await User.findById(user._id).populate({
            path: 'role',
            populate: { path: 'permissions' },
        });

        const userResponse = populatedUser.toObject();
        delete userResponse.password;

        const token = this.generateToken(populatedUser);
        return { user: userResponse, token };
    }

    async login(email, password) {
        const user = await User.findOne({ email }).populate({
            path: 'role',
            populate: { path: 'permissions' },
        });

        if (!user) {
            throw new Error('Credenciales inválidas');
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            throw new Error('Credenciales inválidas');
        }

        const userResponse = user.toObject();
        delete userResponse.password;

        const token = this.generateToken(user);
        return { user: userResponse, token };
    }

    generateToken(user) {
        return jwt.sign(
            {
                id: user._id,
                role: user.role.name,
                permissions: user.role.permissions.map((p) => p.name),
            },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );
    }
}

module.exports = new AuthService();