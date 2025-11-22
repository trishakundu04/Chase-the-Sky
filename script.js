const CITY = "Kolkata";

async function getWeather() {
  const res = await fetch(`/weather?city=${CITY}`);
  const data = await res.json();

  const temp = Math.round(data.main.temp);
  const condition = data.weather[0].main;
  const humidity = data.main.humidity;
  const icon = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

  document.querySelector(".city").textContent = data.name;
  document.querySelector(".temperature").textContent = `${temp}°C`;
  document.querySelector(".condition").textContent = condition;
  document.querySelector(".details").textContent = `Humidity: ${humidity}%`;
  document.querySelector(".weather-icon").src = icon;
  setBackground(condition);
}

function setBackground(condition) {
  const hour = new Date().getHours();
  const isDay = hour >= 6 && hour < 18;
  let bgUrl;

  if (condition === "Clear") {
    bgUrl = isDay
      ? "url('https://images.pexels.com/photos/296234/pexels-photo-296234.jpeg')" 
      : "url('https://images.pexels.com/photos/33824748/pexels-photo-33824748.jpeg')"; 
  } else if (condition === "Clouds") {
    bgUrl = "url('https://images.pexels.com/photos/414659/pexels-photo-414659.jpeg')";
  } else if (condition === "Rain" || condition === "Drizzle") {
    bgUrl = "url('https://images.unsplash.com/photo-1527766833261-b09c3163a791')";
  } else if (condition === "Snow") {
    bgUrl = "url('https://images.pexels.com/photos/7245519/pexels-photo-7245519.jpeg')";
  } else if (condition === "Thunderstorm") {
    bgUrl = "url('https://images.pexels.com/photos/3657143/pexels-photo-3657143.jpeg')";
  } else {
    bgUrl = "url('https://images.pexels.com/photos/414659/pexels-photo-414659.jpeg')";
  }

  document.body.style.backgroundImage = bgUrl;
}


async function getForecast() {
  const res = await fetch(`/forecast?city=${CITY}`);
  const data = await res.json();

  const forecastList = data.list.filter(item => item.dt_txt.includes("12:00:00")).slice(1, 5);

  const container = document.getElementById("forecast");
  container.innerHTML = "";

  forecastList.forEach(day => {
    const date = new Date(day.dt_txt);
    const weekday = date.toLocaleDateString("en-US", { weekday: "short", day: "numeric" });
    const temp = Math.round(day.main.temp);
    const condition = day.weather[0].main;
    const icon = `https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`;

    const card = document.createElement("div");
    card.classList.add("day");
    card.innerHTML = `
      <h3>${weekday}</h3>
      <img src="${icon}" alt="${condition}">
      <p>${condition}</p>
      <p>${temp}°C</p>
    `;
    container.appendChild(card);
  });
}

getWeather();
getForecast();
