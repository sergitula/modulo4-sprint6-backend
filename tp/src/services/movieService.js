const Movie = require('../models/Movie');

class MovieService {
    async getAll() {
        return await Movie.find().sort({ createdAt: -1, _id: -1 });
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