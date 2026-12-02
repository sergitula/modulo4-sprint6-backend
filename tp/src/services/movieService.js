const Movie = require('../models/Movie');

class MovieService {
    // async getAll() {
    //     return await Movie.find().sort({ createdAt: -1, _id: -1 });
    // }

    async getAll({ page = 1, limit = 12, search = '', genre = '', ageRating = '' } = {}) {
        const currentPage = Math.max(1, Number(page) || 1);
        const perPage = Math.max(1, Math.min(50, Number(limit) || 12));
        const skip = (currentPage - 1) * perPage;

        const filter = {};
        // 1. Búsqueda por título (insensible a mayúsculas)
        if (search.trim()) {
            filter.title = new RegExp(search.trim(), 'i');
        }
        // 2. Filtro por género
        if (genre.trim()) {
            filter.genre = new RegExp(`^${genre.trim()}$`, 'i');
        }
        // 3. Filtro por clasificación de edad (clave para cuando sumes perfil Niño)
        if (ageRating.trim()) {
            filter.ageRating = ageRating.trim();
        }
        const [movies, total] = await Promise.all([
            Movie.find(filter)
                .sort({ createdAt: -1, _id: -1 })
                .skip(skip)
                .limit(perPage),
            Movie.countDocuments(filter),
        ]);

        const totalPages = Math.max(1, Math.ceil(total / perPage));

        return {
            movies,
            total,
            page: currentPage,
            limit: perPage,
            totalPages,
        };
    }


    async getById(id) {
        return await Movie.findById(id);
    }

    async create(movieData) {
        const movie = new Movie(movieData);
        return await movie.save();
    }

    async update(id, movieData) {
        return await Movie.findByIdAndUpdate(id, movieData, {
            new: true,
            runValidators: true,
        });
    }

    async delete(id) {
        return await Movie.findByIdAndDelete(id);
    }
}

module.exports = new MovieService();