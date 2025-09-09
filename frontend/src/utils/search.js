// Import request module to make HTTP requests
const request = require('request')

// Fetches the current weather using latitude & longitude
const search = (title, callback) => {
    const APIKEY = 'dee731d9e19bd476d3f02dcc9c6840c4'
    // const url = `https://api.weatherstack.com/current?access_key=${weatherAPIKey}&query=${latitude},${longitude}&units=f`
    // const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(address)}.json?access_token=${mapboxAccessToken}&limit=1`

    const url = `https://api.themoviedb.org/3/search/movie?api_key=${APIKEY}&query=kung+fu+panda`
    //const url = `https://api.themoviedb.org/3/search/movie?api_key=${APIKEY}&query=${encodeURIComponent(title)}`

    // Makes an HTTP request to the Weatherstack API
    // json: true tells request to parse JSON response automatically
    request({ url, json: true}, (error, { body }) => {
        // if(error) {
        //     callback('Unable to connect to TMDB service!', undefined)
        // }
        // else if (body.error){
        //     callback('Unable to connect to find movie!', undefined)
        // }
        // else {
        //     callback(
        //         undefined, 
        //         `${body.current.weather_descriptions[0]}. It is currently ${body.current.temperature} degrees out.`)
        // }
        console.log(body);
    })
}

search()