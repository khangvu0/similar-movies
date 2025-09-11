//entry for frontend
console.log('Client side js file is loaded');

const weatherForm = document.getElementById('movie_form')
const search = document.getElementById('movie_form-input')
const movieContainer = document.getElementById('results')

weatherForm.addEventListener('submit', (e) => {
    e.preventDefault()

    const movie = search.value

    messageOne.textContent = 'Loading...'
    messageOne.textContent = ''

    // Fetch data from this URL THEN run this function
    fetch(`http://localhost:3000/weather?address=${movie}`).then((response) => {
        response.json().then((data) => {
            if (data.error) {
                messageOne.textContent = data.error
            }
            else {
                messageOne.textContent = data.location
                messageOne.textContent = data.forecast
            }
        })
    })
})