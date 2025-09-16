const weatherForm = document.querySelector(".weatherForm");
const cityInput = document.querySelector('.cityInput');
const card = document.querySelector('.card');
const apikey = '5ab43ead622ff06d55b77f68abb3a49d';

weatherForm.addEventListener('submit' , async (event) => {
    event.preventDefault();
    const city = cityInput.value;
    if(city){
        try {
            const weatherdata = await getWeatherData(city)
            weatherinfo(weatherdata);

        } catch (error) {
            console.error('Error');
            displayError(error);
        }
    }
    else{
        displayError(error);
    }
})



async function getWeatherData(city) {
    try {
        const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`
        const response = await fetch(apiUrl);
        if(!response.ok){
            throw new Error("Could not fetch data");    
        }
        return await response.json();
        
    } catch (error) {
        throw new Error('Could not fetch weather data')
    }
}



function weatherinfo(data) {
    
}



function displayError(error) {
    const errordisplay = document.createElement('p')
    errordisplay.textContent = message;
    errordisplay.classList.add('errorDisplay');

    card.textContent = '';
    card.style.display = 'flex';
    card.appendChild(errordisplay);
}
