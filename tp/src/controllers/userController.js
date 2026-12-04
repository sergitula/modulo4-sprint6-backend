const User = require('../models/User');
const Role = require('../models/Role');

// GET /api/users - Listar todos los usuarios (sin contraseña)
const getUsers = async (req, res) => {
    try {
        const users = await User.find()
            .select('-password')
            .populate('role', 'name');

        res.status(200).json(users);
    } catch (error) {
        console.error('Error al obtener usuarios:', error);
        res.status(500).json({ message: 'Error al obtener los usuarios' });
    }
};

// GET /api/users/:id - Obtener un usuario por ID
const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id)
            .select('-password')
            .populate('role', 'name');

        if (!user) {
            return res.status(404).json({ message: 'Usuario no encontrado' });
        }

        res.status(200).json(user);
    } catch (error) {
        console.error('Error al obtener usuario:', error);
        res.status(400).json({ message: 'ID de usuario inválido' });
    }
};

// PUT /api/users/:id - Actualizar username, email o role
const updateUser = async (req, res) => {
    try {
        const { username, email, role } = req.body;
        const updateData = { username, email };

        // Si viene el nombre del rol ("admin", "editor", "user"), buscamos su ObjectId
        if (role) {
            const roleDoc = await Role.findOne({ name: role });
            if (!roleDoc) {
                return res.status(400).json({ message: 'Rol inválido' });
            }
            updateData.role = roleDoc._id;
        }

        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true, runValidators: true }
        )
            .select('-password')
            .populate('role', 'name');

        if (!updatedUser) {
            return res.status(404).json({ message: 'Usuario no encontrado' });
        }

        res.status(200).json(updatedUser);
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: 'El username o email ya está en uso' });
        }
        console.error('Error al actualizar usuario:', error);
        res.status(400).json({ message: 'Error al actualizar el usuario' });
    }
};

// DELETE /api/users/:id - Eliminar un usuario
const deleteUser = async (req, res) => {
    try {
        const deletedUser = await User.findByIdAndDelete(req.params.id);

        if (!deletedUser) {
            return res.status(404).json({ message: 'Usuario no encontrado' });
        }

        res.status(200).json({ message: 'Usuario eliminado correctamente' });
    } catch (error) {
        console.error('Error al eliminar usuario:', error);
        res.status(400).json({ message: 'Error al eliminar el usuario' });
    }
};

module.exports = {
    getUsers,
    getUserById,
    updateUser,
    deleteUser,
};