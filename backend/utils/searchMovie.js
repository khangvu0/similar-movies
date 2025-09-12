// Import request module to make HTTP requests
const request = require('request')
require('dotenv').config();

const apiKey = process.env.API_KEY;

// Searches for a movie given the title and outputs the movie id
const searchMovie = (title, callback) => {
    // encodeURIComponent ensures special characters in address don't break the URL
    const url = `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${encodeURIComponent(title)}`

    // Makes an HTTP request to the TMDB API
    // json: true tells request to parse JSON response automatically
    request({ url, json: true }, (error, { body }) => {
        if(error) {
            callback('Unable to connect to TMDB services!', undefined)
        }
        else if (body.results.length === 0){
            callback('Unable to find movie. Try another search.', undefined)
        }
        else {
            callback(undefined, {
                title: body.results[0].title,
                id: body.results[0].id,
                description: body.results[0].overview,
                date: body.results[0].release_date,
                poster_path: body.results[0].poster_path
            })
        }
    })
}

module.exports = searchMovie