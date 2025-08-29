import { Project } from "./utils.js";
import { wrapper } from "./ui.js";

const toDo = new Project('ToDo List', 1, 'JavaScript', 'toDo',
    `A ToDo list for adding tasks that need to be completed. Comes with features
    such as a checkbox to show the task has been completed, an input box to type in the tasks,
    and a delete button, for deleting tasks`
);

const guess = new Project('Guess The Number Game', 2, 'JavaScript', 'guessTheNumber',
    `A guess the number game that generates a random number to be guessed by the player. 
    Hints are given so if the guees is too high or too low, the player will know. 
    Each time the game is played there are 5 tries for the number to be guessed.
    If users score is greater than highscore, that score becomes the highsore`
);

const weather = new Project ('Weather App', 3, 'JavaScript', 'weatherApp',
    `Weather App that shows the weather conditions of the state in Nigeria that is selected.
    API key from OpenWeather was used to get these weather conditions. An input box is
    available to search for the state desired.`
);


const projectListArray = [toDo, guess, weather]

projectListArray.forEach((project) => {
  const div = document.createElement("div");
  div.innerHTML = `
    <div class='innerWrapper'>
      <div class='icon'>${project.title.charAt(0)}</div>
      <div>
          <p>Title: ${project.title}</p>
          <p>Week: ${project.week}</p>
          <p>Programming Language: ${project.programmingLanguage}</p>
          <p>Description: ${project.description}</p>
      </div>
    </div>
  `;
  wrapper.append(div); 

  const btn = document.createElement('button');
  btn.textContent = 'View Project';
  btn.addEventListener('click', () => project.run())
  
  const innerWrapper = div.querySelector(".innerWrapper");
  innerWrapper.append(btn)
});
