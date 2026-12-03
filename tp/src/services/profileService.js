const Profile = require('../models/Profile');

class ProfileService {
    async getByUser(userId) {
        return await Profile.find({ user: userId }).populate('watchlist');
    }

    async getById(profileId, userId) {
        return await Profile.findOne({ _id: profileId, user: userId }).populate('watchlist');
    }

    async create(userId, data) {
        const profile = new Profile({
            name: data.name,
            isChild: Boolean(data.isChild),
            avatar: data.avatar || (data.isChild ? '🧸' : '🎬'),
            user: userId,
        });
        return await profile.save();
    }

    async update(profileId, userId, data) {
        return await Profile.findOneAndUpdate(
            { _id: profileId, user: userId },
            {
                name: data.name,
                isChild: Boolean(data.isChild),
                ...(data.avatar && { avatar: data.avatar }),
            },
            { new: true, runValidators: true }
        ).populate('watchlist');
    }

    async delete(profileId, userId) {
        return await Profile.findOneAndDelete({ _id: profileId, user: userId });
    }

    // Agregar película a la watchlist (sin duplicados gracias a $addToSet)
    async addToWatchlist(profileId, userId, movieId) {
        return await Profile.findOneAndUpdate(
            { _id: profileId, user: userId },
            { $addToSet: { watchlist: movieId } },
            { new: true }
        ).populate('watchlist');
    }

    // Quitar película de la watchlist 
    async removeFromWatchlist(profileId, userId, movieId) {
        return await Profile.findOneAndUpdate(
            { _id: profileId, user: userId },
            { $pull: { watchlist: movieId } },
            { new: true }
        ).populate('watchlist');
    }
}

module.exports = new ProfileService();