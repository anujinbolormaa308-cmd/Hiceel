class Weather {
  constructor(city, temperature, description, icon) {
    this.city = city;
    this.temperature = temperature;
    this.description = description;
    this.icon = icon;
  }

  render(containerId = "weatherResult") {
    const container = document.getElementById(containerId);
    container.innerHTML = `
      <div class="weather-info">
        <h2>${this.city}</h2>
        <p><strong>${Math.round(this.temperature)}°C</strong></p>
        <p style="text-transform: capitalize;">${this.description}</p>
        <img src="https://openweathermap.org/img/wn/${this.icon}@2x.png" alt="${
      this.description
    }">
      </div>
    `;
  }
}

const apiKey = "ffc74c9e41d3cd99bf6bb25a7f582a7a";

async function getWeather() {
  const input = document.getElementById("cityInput");
  const btn = document.getElementById("searchBtn");
  const resultDiv = document.getElementById("weatherResult");

  const city = input.value.trim();
  if (!city) {
    alert("Хотын нэр оруулна уу!");
    return;
  }

  btn.disabled = true;
  btn.textContent = "Loading...";
  resultDiv.innerHTML = "";

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
    city
  )}&units=metric&appid=${apiKey}`;

  try {
    const res = await fetch(url);

    if (!res.ok) {
      const ct = res.headers.get("content-type") || "";
      if (ct.includes("application/json")) {
        const errData = await res.json();
        throw new Error(errData.message || `API error ${res.status}`);
      } else {
        throw new Error(`Серверийн алдаа: ${res.status} ${res.statusText}`);
      }
    }

    const data = await res.json();
    if (data.cod && data.cod !== 200) {
      throw new Error(data.message || "Хот олдсонгүй");
    }

    const w = new Weather(
      data.name,
      data.main.temp,
      data.weather[0].description,
      data.weather[0].icon
    );
    w.render();
  } catch (err) {
    console.error(err);
    alert("Алдаа: " + err.message);
    resultDiv.innerHTML = `<p style="color: red;">Алдаа: ${err.message}</p>`;
  } finally {
    btn.disabled = false;
    btn.textContent = "Search";
  }
}
document.getElementById("modeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

document.getElementById("searchBtn").addEventListener("click", getWeather);

document.getElementById("cityInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter") getWeather();
});

window.getWeather = getWeather;
