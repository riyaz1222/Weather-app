// Replace this string with your free OpenWeatherMap API key
const apiKey = '55e98ce2f6b78f20789c57072aff4ea9';

const searchBtn = document.getElementById('search-btn');
const cityInput = document.getElementById('city-input');
const weatherInfo = document.getElementById('weather-info');
const errorMessage = document.getElementById('error-message');
const cityName = document.getElementById('city-name');
const temperature = document.getElementById('temperature');
const description = document.getElementById('description');

searchBtn.addEventListener('click', () => {
    const city = cityInput.value;
    if (city) {
        checkWeather(city);
    }
});

// Also trigger search when pressing "Enter" on the keyboard
cityInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        const city = cityInput.value;
        if (city) {
            checkWeather(city);
        }
    }
});

async function checkWeather(city) {
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
        
        if (!response.ok) {
            throw new Error('City not found');
        }
        
        const data = await response.json();
        
        // Update DOM elements with API data
        cityName.textContent = data.name;
        temperature.textContent = `${Math.round(data.main.temp)}°C`;
        description.textContent = data.weather[0].description;
        
        // Show success, hide errors
        weatherInfo.style.display = 'block';
        errorMessage.style.display = 'none';
        
    } catch (error) {
        // Show errors, hide success
        weatherInfo.style.display = 'none';
        errorMessage.style.display = 'block';
    }
}