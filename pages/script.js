const apiKey = "505e454244514c9384f90216243011 "; 
let map;

document.getElementById("getWeatherBtn").addEventListener("click", () => {
  const city = document.getElementById("cityInput").value;
  if (city === "") {
    Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "Please Enter City!",
  
});
    return;
  }
  getWeather(city);
});

document.getElementById("geoBtn").addEventListener("click", () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(position => {
      const { latitude, longitude } = position.coords;
      getWeather(`${latitude},${longitude}`); // WeatherAPI supports lat,long query
    });
  } else {
    alert("Geolocation is not supported by this browser.");
  }
});

function getWeather(query) {
  const url = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${query}&days=5&aqi=no&alerts=no`;

  fetch(url)
    .then(res => res.json())
    .then(data => {
      if (data.error) {
        document.getElementById("weatherResult").innerHTML = "Location not found!";
        return;
      }
      displayWeather(data);
      displayForecast(data.forecast.forecastday);
      showMap(data.location.lat, data.location.lon, data.location.name);
    })
    .catch(err => console.error(err));
}

function displayWeather(data) {
  const weatherHTML = `
    <h3>${data.location.name}, ${data.location.country}</h3>
    <img src="https:${data.current.condition.icon}" alt="${data.current.condition.text}">
    <p>Temperature: ${data.current.temp_c} °C</p>
    <p>Condition: ${data.current.condition.text}</p>
    <p>Humidity: ${data.current.humidity}%</p>
    <p>Wind Speed: ${data.current.wind_kph} kph</p>
  `;
  document.getElementById("weatherResult").innerHTML = weatherHTML;

  changeBackground(data.current.condition.text);
}

function displayForecast(forecastDays) {
  let forecastHTML = "<h4>5-Day Forecast</h4>";
  forecastDays.forEach(day => {
    forecastHTML += `
      <div class="forecast-card">
        <p>${day.date}</p>
        <img src="https:${day.day.condition.icon}" alt="${day.day.condition.text}">
        <p>${day.day.avgtemp_c}°C</p>
      </div>
    `;
  });
  document.getElementById("forecastResult").innerHTML = forecastHTML;
}

function changeBackground(condition) {
  const body = document.body;
  if (condition.toLowerCase().includes("sunny")) {
    body.style.background = "linear-gradient(to right, #f7b733, #fc4a1a)";
  } else if (condition.toLowerCase().includes("cloud")) {
    body.style.background = "linear-gradient(to right, #bdc3c7, #2c3e50)";
  } else if (condition.toLowerCase().includes("rain")) {
    body.style.background = "linear-gradient(to right, #00c6ff, #0072ff)";
  } else if (condition.toLowerCase().includes("snow")) {
    body.style.background = "linear-gradient(to right, #83a4d4, #b6fbff)";
  } else {
    body.style.background = "linear-gradient(to right, #00c6ff, #0072ff)";
  }
}



function showMap(lat, lon, city) {
  const location = { lat: lat, lng: lon };
  map.setCenter(location);
  map.setZoom(10);

  new google.maps.Marker({
    position: location,
    map: map,
    title: city
  });
}

function changeBackground(condition) {
  const body = document.body;
  let bgImage = "images/default.jpg"; // fallback

  if (condition.toLowerCase().includes("sunny") || condition.toLowerCase().includes("clear")) {
    bgImage = "images/sunny.jpg";
  } else if (condition.toLowerCase().includes("cloud")) {
    bgImage = "images/cloudy.jpg";
  } else if (condition.toLowerCase().includes("rain")) {
    bgImage = "images/rainy.jpg";
  } else if (condition.toLowerCase().includes("snow")) {
    bgImage = "images/snowy.jpg";
  }

  body.style.backgroundImage = `url(${bgImage})`;
}