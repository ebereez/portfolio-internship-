const searchInput = document.getElementById('searchInput')
const dropDown = document.getElementById("dropDown");
const weatherInfo = document.getElementById("weatherInfo");
const searchButton = document.getElementById('searchButton');
const searchValues = document.getElementById('searchValues')

const renderWeatherInfo = (weatherInfo, data) => {
  if(!data){
    weatherInfo.innerHTML = `<h2>Error getting data</h2>`
  }
    weatherInfo.innerHTML = `
        <h3>${data.name}</h3>
        <img src='https://openweathermap.org/img/wn/${data.weather[0].icon}.png' alt='icon' id='weatherIcon'/>
        <p>Temperature: ${data?.main?.temp ?? 'N/A'}</p>
        <p>Humidity: ${data?.main?.humidity ?? 'N/A'}</p>
        <p>Pressure: ${data?.main?.pressure ?? 'N/A'}</p>
        <p>Wind Speed: ${data?.wind?.speed ?? 'N/A'} </p>
  `;

}

const showOptionValues = (dropDown, item) => {
  dropDown.innerHTML += `<option value=${item}>${item}</option>`
}

const showNoMatches = (weatherInfo) => {
  weatherInfo.innerHTML = `<h4>No matches found</h4>`
}

const displayLoader = (weatherInfo) => {
  weatherInfo.innerHTML = `<div class="loader"></div>`
}

const createButton = (item, showWeather) => {
  const btn = document.createElement("button");
  btn.value = item;
  btn.textContent = item;

  btn.addEventListener("click", showWeather);

  searchValues.appendChild(btn);
  
}


export {searchInput, dropDown, weatherInfo, searchButton, searchValues, renderWeatherInfo, showOptionValues, showNoMatches, displayLoader, createButton}