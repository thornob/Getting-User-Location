const button = document.getElementById("get-location-button");
const output = document.getElementById("output");

async function getData(lat, long) {
  const response = await fetch(
    `https://api.weatherapi.com/v1/current.json?key=c94824d5534b45efa4251903250911&q=${lat},${long}&aqi=yes`
  );
  return await response.json();
}

async function gotLocation(position) {
  const result = await getData(position.coords.latitude, position.coords.longitude);

  // ✅ Show result on webpage instead of console
  output.innerHTML = `
    <p><strong>LocalTime:</strong> ${result.location.localtime}, ${result.location.tz_id}</p>
    <p><strong>Location:</strong> ${result.location.name}, ${result.location.country}</p>
    <p><strong>Temperature:</strong> ${result.current.temp_c}°C (Feels like ${result.current.feelslike_c}°C)</p>
    <p><strong>Condition:</strong> ${result.current.condition.text}</p>`;
}

function failedToGet() {
  output.innerHTML = `<p style="color:red;">❌ Unable to get your location.</p>`;
}

button.addEventListener("click", async () => {
  output.innerHTML = `<p>📍 Getting your location...</p>`;
  navigator.geolocation.getCurrentPosition(gotLocation, failedToGet);
});
