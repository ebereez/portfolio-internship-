import {searchInput, weatherInfo,
        dropDown, searchValues, 
        renderWeatherInfo, showNoMatches, 
        displayLoader, showOptionValues, createButton
       } from "./ui.js";
import {baseUrl, apiKey, nigerianStates} from "./lib.js"

async function getWeather(state) {
  const url = `${baseUrl}/weather?q=${state},NG&APPID=${apiKey}`;

  if (state.trim() != "") {
    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      return await response.json();


    } catch (error) {
        throw error
    } finally {
      console.log("Fetch attempt finished."); 
    }
  }

}

async function showWeather(event) {
  const state = event.target.value

  displayLoader(weatherInfo);
  
  try {
        let data = await getWeather(state);
        if (!data) return;

        renderWeatherInfo(weatherInfo, data);
  }catch(error){
        renderWeatherInfo(weatherInfo);     
  }

}

const renderAllOptions = () => {
    nigerianStates.forEach((item) => {
    showOptionValues(dropDown, item)
  })
}

const getUsersOption = () => {
  const usersOption = searchInput.value.toLowerCase();
  let shownStates;

  if(usersOption.trim() != ''){
    searchValues.innerHTML = ''

    shownStates = nigerianStates.filter((item) => 
      item.toLowerCase().startsWith(usersOption)
    )

    shownStates.forEach((item) => {
      createButton(item, showWeather);
    })
  }

  if(shownStates.length === 0){
    showNoMatches(weatherInfo);
  }
}


export {showWeather, renderAllOptions, getUsersOption}