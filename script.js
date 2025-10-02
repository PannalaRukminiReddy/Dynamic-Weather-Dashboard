const apiKey = '3f7f7f745a3c12cf9db1d101b39a3b29'; 

function getWeatherByCity() {
  const city = document.getElementById('city-input').value.trim();
  if (!city) {
    document.getElementById('weather-info').innerHTML = '<p>Please enter a city name.</p>';
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

  fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error('City not found');
      }
      return response.json();
    })
    .then(data => {
      const weatherInfo = `
        <h2>${data.name}</h2>
        <p><strong>Temperature:</strong> ${data.main.temp}°C</p>
        <p><strong>Condition:</strong> ${data.weather[0].description}</p>
        <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
      `;
      document.getElementById('weather-info').innerHTML = weatherInfo;
    })
    .catch(error => {
      document.getElementById('weather-info').innerHTML = `<p>${error.message}</p>`;
    });
}
