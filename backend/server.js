//entry point for backend - with all APIs
const path = require('path');
const express = require('express');
const hbs = require('hbs')
const searchMovie = require('./utils/searchMovie')
const similarMovie = require('./utils/similarMovie')

const app = express();

// Define paths for Express config
const frontendDirectoryPath = path.join(__dirname, '../frontend')
const viewsPath = path.join(__dirname, '../frontend/templates/views')
const partialsPath = path.join(__dirname, '../frontend/templates/partials')

// Setup handlebars engine and views location
app.set('view engine', 'hbs')
app.set('views', viewsPath)
hbs.registerPartials(partialsPath)

// Handlebars helpers for pagination
hbs.registerHelper("increment", value => parseInt(value) + 1);
hbs.registerHelper("decrement", value => parseInt(value) - 1);
hbs.registerHelper("ifCond", function (v1, operator, v2, options) {
  switch (operator) {
    case ">": return (v1 > v2) ? options.fn(this) : options.inverse(this);
    case "<": return (v1 < v2) ? options.fn(this) : options.inverse(this);
    case "==": return (v1 == v2) ? options.fn(this) : options.inverse(this);
    default: return options.inverse(this);
  }
});

// Serve static files from the 'frontend' directory
app.use(express.static(frontendDirectoryPath));

app.get('', (req, res) => {
    res.render('index')
})

app.get('/search', (req, res) => {
  if (!req.query.movie) {
    return res.render('index', { error: "You must provide a movie title" })
  }

  const page = req.query.page || 1; // default to page 1

  searchMovie(req.query.movie, (error, movie) => {
    if (error) {
      return res.render('index', { error })
    }

    similarMovie(movie.id, page, (error, movies) => {
      if (error) {
        return res.render('index', { error })
      }

      const movieArr = movies.results;
      const movieList = movieArr.map(m => ({
        title: m.title,
        description: m.overview,
        date: m.release_date,
        poster_path: m.poster_path
      }));

      res.render('index', {
        mainMovie: {
          title: movie.title,
          description: movie.description,
          date: movie.date,
          poster_path: movie.poster_path
        },
        similarMovies: movieList,
        pagination: {
          page: movies.page,
          total_pages: movies.total_pages,
          query: req.query.movie
        }
      })
    })
  })
})

// Catch-all for any routes not matched above
app.use((req, res) => {
  res.status(404).render('404', {
    errorMessage: 'Page not found.'
  })
})

// Start the server
require('dotenv').config();
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});