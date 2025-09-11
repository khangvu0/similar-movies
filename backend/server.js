//entry point for backend - with all APIs
const path = require('path');
const express = require('express');
// const hbs = require('hbs')
// const searchMovie = require('./utils/searchMovie')
// const similarMovie = require('./utils/similarMovie')

const app = express();

// Define paths for Express config
const frontendDirectoryPath = path.join(__dirname, '../frontend')
const viewsPath = path.join(__dirname, '../views')

// Setup handlebars engine and views location
app.set('view engine', 'hbs')
app.set('views', viewsPath)
hbs.registerPartials(partialsPath)

// Serve static files from the 'frontend' directory
app.use(express.static(frontendDirectoryPath));

// Start the server
const port = 3000;
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});

app.get('', (req, res) => {
    res.render('index', {
        title: 'Weather',
        name: 'Khang Vu'
    })
})

// app.get('/data', (req, res) => {
//   searchMovie(req.query.address, (error, movieId) => {
//     if (error) {
//         return res.send({ error })
//     }

//     similarMovie(movieId, (error, movies) => {
//         if (error) {
//             return res.send( { error })
//         }

//         const movieArr = movies.id
//         const movieList = movieArr.map(movie => ({
//             title: movie.title,
//             description: movie.overview,
//             date: movie.release_date,
//             poster_path: movie.poster_path
//             }));

//         res.send(movieList)
//     })
// })
// });

// app.get('/test', (req, res) => {
//   res.send('Test');
// });