import { dropDown, searchButton } from "./ui.js";
import { showWeather, getUsersOption, renderAllOptions } from "./utils.js";

dropDown.addEventListener("change", showWeather);
searchButton.addEventListener('click', getUsersOption)
renderAllOptions();
