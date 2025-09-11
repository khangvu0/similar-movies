// Import request module to make HTTP requests
const request = require('request')
require('dotenv').config();

const apiKey = process.env.API_KEY;

// Outputs similar movies given movie id
const similarMovie = (id, callback) => {
    // encodeURIComponent ensures special characters in address don't break the URL
    const url = `https://api.themoviedb.org/3/movie/${id}/similar?api_key=${apiKey}`

    // Makes an HTTP request to the TMDB API
    // json: true tells request to parse JSON response automatically
    request({ url, json: true }, (error, { body }) => {
        if(error) {
            callback('Unable to connect to TMDB services!', undefined)
        }
        else if (body.success === false){
            callback('Unable to find movie. Try another search.', undefined)
        }
        else {
            callback(undefined, {
                id: body.results
            })
        }
    })
}

module.exports = similarMovie