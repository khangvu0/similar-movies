// Import request module to make HTTP requests
const request = require('request')
const searchMovie = require('./searchMovie')
const similarMovie = require('./similarMovie')

searchMovie('Thor', (error, movieId) => {
    console.log("Error: ", error);
    console.log("Movie ID: ", movieId);

    similarMovie(movieId, (error, movies) => {
        console.log("Error: ", error);

        const movieArr = movies.id
        const movieList = movieArr.map(movie => ({
            title: movie.title,
            description: movie.overview,
            date: movie.release_date,
            poster_path: movie.poster_path
            }));
        console.log('Unsorted Movie List: ', movieList);
    })
})