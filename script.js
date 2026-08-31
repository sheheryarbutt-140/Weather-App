
// =========================
// GET HTML ELEMENTS
// =========================

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const locationBtn = document.getElementById("locationBtn");
const errorMessage = document.getElementById("errorMessage");

const cityName = document.getElementById("cityName");
const locationInfo = document.getElementById("locationInfo");

const dateElement = document.getElementById("date");
const localTime = document.getElementById("localTime");
const lastUpdated = document.getElementById("lastUpdated");

const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");

const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const feelsLike = document.getElementById("feelsLike");

const weatherIcon = document.querySelector(".weather-icon");


// =========================
// WEATHER INFORMATION
// =========================

function getWeatherInfo(code) {

    if (code === 0) {
        return {
            condition: "Clear Sky",
            icon: "☀️"
        };
    }

    if (code === 1) {
        return {
            condition: "Mainly Clear",
            icon: "🌤️"
        };
    }

    if (code === 2) {
        return {
            condition: "Partly Cloudy",
            icon: "⛅"
        };
    }

    if (code === 3) {
        return {
            condition: "Cloudy",
            icon: "☁️"
        };
    }

    if (code >= 45 && code <= 48) {
        return {
            condition: "Foggy",
            icon: "🌫️"
        };
    }

    if (code >= 51 && code <= 55) {
        return {
            condition: "Drizzle",
            icon: "🌦️"
        };
    }

    if (code >= 56 && code <= 57) {
        return {
            condition: "Freezing Drizzle",
            icon: "🌧️"
        };
    }

    if (code >= 61 && code <= 67) {
        return {
            condition: "Rainy",
            icon: "🌧️"
        };
    }

    if (code >= 71 && code <= 77) {
        return {
            condition: "Snowy",
            icon: "❄️"
        };
    }

    if (code >= 80 && code <= 82) {
        return {
            condition: "Rain Showers",
            icon: "🌦️"
        };
    }

    if (code >= 85 && code <= 86) {
        return {
            condition: "Snow Showers",
            icon: "🌨️"
        };
    }

    if (code >= 95 && code <= 99) {
        return {
            condition: "Thunderstorm",
            icon: "⛈️"
        };
    }

    return {
        condition: "Unknown",
        icon: "🌤️"
    };
}


// =========================
// CHANGE WEATHER THEME
// =========================

function changeWeatherTheme(code) {

    document.body.classList.remove(
        "sunny",
        "cloudy",
        "rainy",
        "storm",
        "snowy",
        "foggy"
    );


    if (code === 0 || code === 1) {

        document.body.classList.add("sunny");

    }

    else if (code === 2 || code === 3) {

        document.body.classList.add("cloudy");

    }

    else if (code >= 45 && code <= 48) {

        document.body.classList.add("foggy");

    }

    else if (
        (code >= 51 && code <= 67) ||
        (code >= 80 && code <= 82)
    ) {

        document.body.classList.add("rainy");

    }

    else if (
        (code >= 71 && code <= 77) ||
        (code >= 85 && code <= 86)
    ) {

        document.body.classList.add("snowy");

    }

    else if (code >= 95) {

        document.body.classList.add("storm");

    }

    else {

        document.body.classList.add("cloudy");

    }
}


// =========================
// GET DAY NAME
// =========================

function getDayName(dateString) {

    const date = new Date(dateString + "T00:00:00");

    return date.toLocaleDateString("en-US", {
        weekday: "short"
    });
}


// =========================
// UPDATE LOCAL TIME
// =========================

function updateLocalTime(timezone) {

    const time = new Date().toLocaleTimeString(
        "en-US",
        {
            timeZone: timezone,
            hour: "numeric",
            minute: "2-digit",
            second: "2-digit"
        }
    );

    localTime.textContent = time;
}


// =========================
// UPDATE DATE
// =========================

function updateDate() {

    const now = new Date();

    dateElement.textContent =
        now.toLocaleDateString(
            "en-US",
            {
                weekday: "long",
                month: "long",
                day: "numeric",
                year: "numeric"
            }
        );
}


// =========================
// UPDATE FORECAST
// =========================

function updateForecast(data) {

    for (let i = 0; i < 5; i++) {

        const dayNumber = i + 1;

        const date =
            data.daily.time[i];

        const maxTemperature =
            Math.round(
                data.daily.temperature_2m_max[i]
            );

        const weatherCode =
            data.daily.weather_code[i];

        const weatherInfo =
            getWeatherInfo(weatherCode);


        document.getElementById(
            `day${dayNumber}`
        ).textContent =
            getDayName(date);


        document.getElementById(
            `icon${dayNumber}`
        ).textContent =
            weatherInfo.icon;


        document.getElementById(
            `temp${dayNumber}`
        ).textContent =
            `${maxTemperature}°C`;


        document.getElementById(
            `condition${dayNumber}`
        ).textContent =
            weatherInfo.condition;
    }
}


// =========================
// LOADING
// =========================

function showLoading() {

    searchBtn.textContent = "Loading...";
    searchBtn.disabled = true;

    locationBtn.textContent =
        "Getting Location...";

    errorMessage.textContent = "";
}


function hideLoading() {

    searchBtn.textContent = "Search";
    searchBtn.disabled = false;

    locationBtn.textContent =
        "📍 Use My Location";
}


// =========================
// UPDATE WEATHER CARD
// =========================

function updateWeatherCard(
    current,
    locationName,
    countryName,
    timezone
) {

    const weatherInfo =
        getWeatherInfo(
            current.weather_code
        );


    // City

    cityName.textContent =
        locationName;


    // Country

    locationInfo.textContent =
        `${locationName}, ${countryName}`;


    // Temperature

    temperature.textContent =
        `${Math.round(current.temperature_2m)}°C`;


    // Condition

    condition.textContent =
        weatherInfo.condition;


    // Icon

    weatherIcon.textContent =
        weatherInfo.icon;


    // Humidity

    humidity.textContent =
        `${current.relative_humidity_2m}%`;


    // Wind

    wind.textContent =
        `${Math.round(current.wind_speed_10m)} km/h`;


    // Feels Like

    feelsLike.textContent =
        `${Math.round(current.apparent_temperature)}°C`;


    // Date

    updateDate();


    // Local Time

    updateLocalTime(timezone);


    // Last Updated

    lastUpdated.textContent =
        "Last updated: Just now";


    // Background

    changeWeatherTheme(
        current.weather_code
    );
}


// =========================
// GET WEATHER DATA
// =========================

async function getWeatherData(
    latitude,
    longitude
) {

    const response = await fetch(

        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max&timezone=auto&forecast_days=5`

    );


    if (!response.ok) {

        throw new Error(
            "Weather API request failed"
        );
    }


    return await response.json();
}


// =========================
// SEARCH WEATHER BY CITY
// =========================

async function searchWeather() {

    const city =
        cityInput.value.trim();


    if (city === "") {

        errorMessage.textContent =
            "Please enter a city name.";

        return;
    }


    try {

        showLoading();


        // =========================
        // FIND CITY
        // =========================

        const locationResponse =
            await fetch(

                `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`

            );


        if (!locationResponse.ok) {

            throw new Error(
                "Location search failed"
            );
        }


        const locationData =
            await locationResponse.json();


        if (
            !locationData.results ||
            locationData.results.length === 0
        ) {

            errorMessage.textContent =
                "City not found. Please try another city.";

            return;
        }


        const location =
            locationData.results[0];


        // =========================
        // GET WEATHER
        // =========================

        const weatherData =
            await getWeatherData(
                location.latitude,
                location.longitude
            );


        // =========================
        // UPDATE WEATHER
        // =========================

        updateWeatherCard(

            weatherData.current,

            location.name,

            location.country || "",

            weatherData.timezone

        );


        // =========================
        // UPDATE FORECAST
        // =========================

        updateForecast(
            weatherData
        );


        // Clear error

        errorMessage.textContent = "";


    } catch (error) {

        console.error(error);

        errorMessage.textContent =
            "Unable to get weather data. Please check your internet connection.";

    } finally {

        hideLoading();

    }
}


// =========================
// GET MY LOCATION
// =========================

function getMyLocation() {

    errorMessage.textContent = "";


    if (!navigator.geolocation) {

        errorMessage.textContent =
            "Geolocation is not supported by your browser.";

        return;
    }


    locationBtn.textContent =
        "Getting Location...";


    navigator.geolocation.getCurrentPosition(

        async function(position) {

            try {

                showLoading();


                const latitude =
                    position.coords.latitude;

                const longitude =
                    position.coords.longitude;


                // =========================
                // WEATHER
                // =========================

                const weatherData =
                    await getWeatherData(
                        latitude,
                        longitude
                    );


                // =========================
                // REVERSE GEOCODING
                // =========================

                const locationResponse =
                    await fetch(

                        `https://geocoding-api.open-meteo.com/v1/reverse?latitude=${latitude}&longitude=${longitude}&count=1&language=en&format=json`

                    );


                const locationData =
                    await locationResponse.json();


                let locationName =
                    "My Location";

                let countryName =
                    "";


                if (
                    locationData.results &&
                    locationData.results.length > 0
                ) {

                    locationName =
                        locationData.results[0].name ||
                        "My Location";

                    countryName =
                        locationData.results[0].country ||
                        "";
                }


                // =========================
                // UPDATE
                // =========================

                updateWeatherCard(

                    weatherData.current,

                    locationName,

                    countryName,

                    weatherData.timezone

                );


                updateForecast(
                    weatherData
                );


            } catch (error) {

                console.error(error);

                errorMessage.textContent =
                    "Unable to get weather information.";

            } finally {

                hideLoading();

            }

        },

        function(error) {

            hideLoading();


            if (error.code === 1) {

                errorMessage.textContent =
                    "Location permission was denied.";

            }

            else if (error.code === 2) {

                errorMessage.textContent =
                    "Unable to determine your location.";

            }

            else {

                errorMessage.textContent =
                    "Location request timed out.";

            }

        }

    );
}


// =========================
// SEARCH BUTTON
// =========================

searchBtn.addEventListener(
    "click",
    searchWeather
);


// =========================
// ENTER KEY
// =========================

cityInput.addEventListener(
    "keypress",
    function(event) {

        if (event.key === "Enter") {

            searchWeather();

        }

    }
);


// =========================
// LOCATION BUTTON
// =========================

locationBtn.addEventListener(
    "click",
    getMyLocation
);


// =========================
// INITIAL DATE
// =========================

updateDate();

