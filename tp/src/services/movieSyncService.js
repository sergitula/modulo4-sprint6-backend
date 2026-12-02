const Movie = require('../models/Movie');
const dns = require('dns');
dns.setDefaultResultOrder('ipv4first');

const TMDB_GENRES = {
    28: 'Acción',
    12: 'Aventura',
    16: 'Animación',
    35: 'Comedia',
    80: 'Crimen',
    18: 'Drama',
    14: 'Fantasía',
    27: 'Terror',
    878: 'Ciencia ficción',
    53: 'Suspenso',
};

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const syncMoviesFromAPI = async (pagesToFetch = 5) => {
    const baseUrl = process.env.TMDB_API_URL.replace(/&?page=\d+/, '');
    const separator = baseUrl.includes('?') ? '&' : '?';
    let allRawMovies = [];

    for (let page = 1; page <= pagesToFetch; page++) {
        const response = await fetch(`${baseUrl}${separator}page=${page}`, {
            headers: {
                Authorization: `Bearer ${process.env.TMDB_ACCESS_TOKEN}`,
                accept: 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error(`Error al consultar TMDB (página ${page}): ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        if (data.results && data.results.length > 0) {
            allRawMovies = allRawMovies.concat(data.results);
        }

        await delay(150);
    }

    if (allRawMovies.length === 0) {
        return { fetched: 0, inserted: 0, skipped: 0 };
    }

    const operations = allRawMovies
        .filter((m) => m.title && m.overview && m.poster_path)
        .map((m) => {
            const year = m.release_date ? Number(m.release_date.slice(0, 4)) : new Date().getFullYear();
            const firstGenreId = m.genre_ids?.[0];

            const formattedMovie = {
                externalId: String(m.id),
                title: m.title,
                description: m.overview,
                poster: `https://image.tmdb.org/t/p/w500${m.poster_path}`,
                genre: TMDB_GENRES[firstGenreId] || 'General',
                year,
                ageRating: m.adult ? '+18' : '+13',
            };

            return {
                updateOne: {
                    filter: { externalId: formattedMovie.externalId },
                    update: { $setOnInsert: formattedMovie },
                    upsert: true,
                },
            };
        });

    const result = await Movie.bulkWrite(operations);
    const inserted = result.upsertedCount || 0;

    return {
        fetched: operations.length,
        inserted,
        skipped: operations.length - inserted,
    };
};

module.exports = { syncMoviesFromAPI };