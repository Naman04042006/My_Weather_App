const apiKey = "YOUR_API_KEY"; 
function getWeather() {
  const city = document.getElementById("cityInput").value;
  const result = document.getElementById("result");

  if (!city) {
    result.innerHTML = "⚠️ Please enter a city.";
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error("City not found");
      }
      return response.json();
    })
    .then(data => {
      const weather = data.weather[0].description;
      const temp = data.main.temp;
      const humidity = data.main.humidity;
      const wind = data.wind.speed;

      result.innerHTML = `
        <strong>${city.toUpperCase()}</strong><br />
        🌡 Temperature: ${temp} °C <br />
        💧 Humidity: ${humidity}% <br />
        🌬 Wind Speed: ${wind} m/s <br />
        🌤 Description: ${weather}
      `;
    })
    .catch(error => {
      result.innerHTML = `❌ Error: ${error.message}`;
    });
}