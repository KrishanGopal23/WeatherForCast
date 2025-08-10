const lat = document.querySelector("#lat");
const lon = document.querySelector("#lon"); 
const weatherMain = document.querySelector("#weather-main");
const weatherDescription= document.querySelector("#weather-description");
const temp = document.querySelector("#temp");
const feelLike = document.querySelector("#feels-like");
const tempMin = document.querySelector("#temp-min");
const tempMax = document.querySelector("#temp-max");
const pressure = document.querySelector("#pressure");
const humidity = document.querySelector("#humidity");
const windSpeed = document.querySelector("#wind-speed");
const windDirection = document.querySelector("#wind-direction");
const visibility = document.querySelector("#visibility");
const searchButton = document.querySelector("#search-button");
const searchInput = document.querySelector("#search-input");

async function fetchData(city) {
  
  let api = "api_key_here"; // Replace with your actual API key
  
  let link = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api}`;
  const response = await fetch(link);
  const data = await response.json();
  console.log(data.sys);
  lat.innerText = data.coord.lat;
  lon.innerText = data.coord.lon;
  weatherMain.innerText = data.weather[0].main;
  weatherDescription.innerText = data.weather[0].description; 
  temp.innerText = (data.main.temp - 273.15).toFixed(2) + " °C";
  feelLike.innerText = (data.main.feels_like - 273.15).toFixed(2) + " °C";
  tempMin.innerText = (data.main.temp_min - 273.15).toFixed(2) + " °C";
  tempMax.innerText = (data.main.temp_max - 273.15).toFixed(2) + " °C";
  pressure.innerText = data.main.pressure + " hPa";
  humidity.innerText = data.main.humidity + " %";
  windSpeed.innerText = data.wind.speed + " m/s";
  windDirection.innerText = data.wind.deg + "°";
  visibility.innerText = (data.visibility / 1000) + " km";
  

}

searchButton.addEventListener("click",() => {
  const city = searchInput.value;
    fetchData(city);
  }
);

