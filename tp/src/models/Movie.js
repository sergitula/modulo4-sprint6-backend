const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema(
    {
        title: { type: String, required: true, trim: true },
        description: { type: String, required: true, trim: true },
        poster: { type: String, required: true, trim: true },
        genre: { type: String, required: true, trim: true },
        year: { type: Number, required: true },
        ageRating: {
            type: String,
            enum: ['ATP', '+13', '+18'],
            default: 'ATP',
        },
        externalId: {
            type: String,
            unique: true,
            sparse: true, // Permite que películas creadas manualmente no tengan este campo
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model('Movie', movieSchema);