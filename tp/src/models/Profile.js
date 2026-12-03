const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'El nombre del perfil es obligatorio'],
            trim: true,
            minlength: [2, 'El nombre debe tener al menos 2 caracteres'],
            maxlength: [30, 'El nombre no puede superar los 30 caracteres'],
        },
        isChild: {
            type: Boolean,
            default: false,
        },
        avatar: {
            type: String,
            default: '🎬',
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        watchlist: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Movie',
            },
        ],
    },
    { timestamps: true }
);

module.exports = mongoose.model('Profile', profileSchema);