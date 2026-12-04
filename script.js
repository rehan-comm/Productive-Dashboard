const hour = document.querySelector(".hour");
const minute = document.querySelector(".minute");
const second = document.querySelector(".second");
const day = document.querySelector(".day");
const date = document.querySelector(".date");
const month = document.querySelector(".month");
const time_content = document.querySelector(".time-content")
const time_card = document.querySelector(".time-card")
const location_name = document.querySelector("#location");
const temperature = document.querySelector("#temperature");
const condition = document.querySelector("#condition");
const weather_status = document.querySelector("#weather-status");
const humidity = document.querySelector("#humidity");
const wind = document.querySelector("#wind");
const rain = document.querySelector("#rain");




// Set Date

const updateDate = () => {
    const now = new Date();
    day.textContent = now.toLocaleDateString("en-US", { weekday: "long" });
    month.textContent = now.toLocaleDateString("en-US", { month: "long" });
    date.textContent = now.getDate();
}
updateDate()

// Set Time

const updateTime = () => {
    const time = new Date();
    hour.textContent = time.getHours()
    minute.textContent = time.getMinutes()
    second.textContent = time.getSeconds()
}

updateTime()

setInterval(updateTime, 1000)

// Show greeting

const showGreeting = () => {
    if (Number(hour.textContent) > 19) {
        const greeting = document.createElement("span")
        greeting.classList.add("greeting")
        greeting.innerHTML = "Good Night"
        time_content.appendChild(greeting)
        time_card.style.backgroundImage = 'url("night_bg.jpg")';
    } else if (Number(hour.textContent) > 4) {
        greeting.innerHTML = "Good Morning"
        time_card.style.backgroundImage = 'url("day_bg.jpg")';
    } else if (Number(hour.textContent) > 11) {
        greeting.innerHTML = "Good Afternoon"
        time_card.style.backgroundImage = 'url("day_bg.jpg")';
    } else if (Number(hour.textContent) > 17) {
        greeting.innerHTML = "Good Evening"
        time_card.style.backgroundImage = 'url("evening_bg.jpg")';
    }
}

showGreeting()

// Showing Weather

const apiKey = "5dfd36afd2d34833b53160256262811";

const getWeather = async (location) => {

    weather_status.textContent = "Loading weather...";

    try {
        const res = await fetch(
            `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${location}&days=3`
        );

        const data = await res.json();
        humidity.textContent = data.current.humidity + "%";

        wind.textContent = data.current.wind_kph + " km/h";

        rain.textContent = data.current.precip_mm + " mm";

        if (!res.ok) {
            throw new Error(data.error?.message || "API failed");
        }

        location_name.textContent = data.location.name;
        temperature.textContent = data.current.temp_c + "°C";
        condition.textContent = data.current.condition.text;

        weather_status.textContent = "";

    } catch (error) {
        weather_status.textContent = error.message;
        console.error(error);
    }
};

navigator.geolocation.getCurrentPosition(
    (position) => {

        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        getWeather(`${lat},${lon}`);

    },
    (error) => {

        getWeather("Multan");

    }
);