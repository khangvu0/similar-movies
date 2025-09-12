// Import request module to make HTTP requests
const request = require('request')
require('dotenv').config();

const apiKey = process.env.API_KEY;

// Outputs similar movies given movie id
const similarMovie = (id, page = 1, callback) => {
  const url = `https://api.themoviedb.org/3/movie/${id}/similar?api_key=${apiKey}&page=${page}`;

  request({ url, json: true }, (error, { body }) => {
    if (error) {
      callback('Unable to connect to TMDB services!', undefined)
    }
    else if (body.success === false) {
      callback('Unable to find movie. Try another search.', undefined)
    }
    else {
      callback(undefined, {
        results: body.results,
        page: body.page,
        total_pages: body.total_pages
      })
    }
  })
}

module.exports = similarMovie