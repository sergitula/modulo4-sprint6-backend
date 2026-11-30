require('dotenv').config();
const mongoose = require('mongoose');
const dns = require('dns');
const Permission = require('../models/Permission');
const Role = require('../models/Role');

dns.setServers(['8.8.8.8', '1.1.1.1']);

const initialPermissions = [
    { name: 'read:movies', description: 'Ver catálogo y detalle de películas' },
    { name: 'create:movies', description: 'Crear nuevas películas' },
    { name: 'update:movies', description: 'Editar películas existentes' },
    { name: 'delete:movies', description: 'Eliminar películas' },
];

const initialRoles = [
    {
        name: 'user',
        description: 'Usuario básico',
        permissions: ['read:movies'],
    },
    {
        name: 'editor',
        description: 'Editor de contenido',
        permissions: ['read:movies', 'create:movies', 'update:movies'],
    },
    {
        name: 'admin',
        description: 'Administrador del sistema',
        permissions: ['read:movies', 'create:movies', 'update:movies', 'delete:movies'],
    },
];

async function seed() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Conectado a MongoDB para seed');

        // 1. Crear o actualizar permisos
        const permissionMap = {};
        for (const perm of initialPermissions) {
            const doc = await Permission.findOneAndUpdate(
                { name: perm.name },
                perm,
                { upsert: true, new: true }
            );
            permissionMap[perm.name] = doc._id;
        }

        // 2. Crear o actualizar roles con sus referencias
        for (const role of initialRoles) {
            const permIds = role.permissions.map((name) => permissionMap[name]);
            await Role.findOneAndUpdate(
                { name: role.name },
                {
                    name: role.name,
                    description: role.description,
                    permissions: permIds,
                },
                { upsert: true, new: true }
            );
        }

        console.log('✅ Roles y permisos inicializados correctamente');
    } catch (error) {
        console.error('❌ Error en el seed:', error.message);
    } finally {
        await mongoose.disconnect();
    }
}

seed();