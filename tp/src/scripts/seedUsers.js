require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs'); // Si instalaste "bcrypt", cambiá esta línea a require('bcrypt')
const User = require('../models/User');
const Role = require('../models/Role');
const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

require('dotenv').config();

const seedUsers = async () => {
    try {
        // Asegurate de que el nombre de la variable coincida con tu .env (ej: MONGO_URI o MONGODB_URI)
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Conectado a MongoDB');

        const editorRole = await Role.findOne({ name: 'editor' });
        const adminRole = await Role.findOne({ name: 'admin' });

        if (!editorRole || !adminRole) {
            throw new Error('Faltan los roles editor o admin en la base de datos. Corré primero el seed de roles.');
        }

        const hashedPassword = await bcrypt.hash('pass123', 10);

        const usersToCreate = [
            {
                username: 'editor',
                email: 'editor@test.com',
                password: hashedPassword,
                role: editorRole._id,
            },
            {
                username: 'admin',
                email: 'admin@test.com',
                password: hashedPassword,
                role: adminRole._id,
            },
        ];

        for (const userData of usersToCreate) {
            const exists = await User.findOne({ email: userData.email });
            if (!exists) {
                await User.create(userData);
                console.log(`Usuario creado: ${userData.email}`);
            } else {
                console.log(`Ya existe: ${userData.email}`);
            }
        }

        console.log('Seed de usuarios finalizado.');
    } catch (error) {
        console.error('Error en el seed de usuarios:', error.message);
    } finally {
        await mongoose.disconnect();
        process.exit();
    }
};

seedUsers();