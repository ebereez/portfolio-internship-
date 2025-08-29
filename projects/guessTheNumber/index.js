const inputNumber = document.getElementById("inputNumber");
const enterButton = document.getElementById('enterButton');
const usersNumberOfTries = document.getElementById('numberOfTries');
const scoreOfUser = document.getElementById('score')
const info = document.getElementById('information')
const footer = document.getElementsByTagName('footer')[0];
const restartGameButton = document.getElementById('restartGame')


let generatedRandomNumber;
let usersNumber;
let highScore = 0;
let usersScore = 0;
let numberOfTries = 5;

const savedHighScore = localStorage.getItem('HighScore');
highScore = savedHighScore === null ? 0 : savedHighScore;

const generatedNumber = () => {
    generatedRandomNumber =  Math.floor(Math.random() * 100) + 1
    return generatedRandomNumber
}

const getUsersNumber = () => {

     if(isNaN(inputNumber.value)){
        alert('Please enter a valid number');
        return;
    }else if(inputNumber.value > 100 || inputNumber.value < 1){
        alert('Enter a number between 1 and 100')
        return;
    }else {
        usersNumber = Number(inputNumber.value)
        console.log(usersNumber);
        return usersNumber;
    }
 
}

const restartGame = () => {
    usersScore = 0;
    scoreOfUser.innerText = `Score: ${usersScore}`
    numberOfTries = 5;
    usersNumberOfTries.innerText = `Number of Tries: ${numberOfTries}`
    hints.innerText = ''
    enterButton.disabled = false;
}

const playGame = () => {
    getUsersNumber();

    if (usersNumber) {
        if (usersNumber == generatedRandomNumber){     
            hints.innerText = `You guessed the number
            New level unlocked
            `
            usersScore += 1;
            scoreOfUser.innerText = `Score: ${usersScore}`
            generatedNumber();
            console.log(generatedRandomNumber);
        }else if(usersNumber > generatedRandomNumber){
            hints.innerText = 'Too high' 
            numberOfTries--;
            usersNumberOfTries.innerText = `Number of Tries: ${numberOfTries}`
        }else if(usersNumber < generatedRandomNumber){
            hints.innerText = 'Too low'
            numberOfTries--;
            usersNumberOfTries.innerText = `Number of Tries: ${numberOfTries}`
        }

        if(numberOfTries === 0){
            hints.innerText = 'Game Over, Try Again'
            enterButton.disabled = true;
            
            if(usersScore > highScore){
                highScore = usersScore;
                localStorage.setItem('HighScore', highScore)
                usersHighScore.innerHTML = `Highscore : ${highScore}`
            }
        }
    }  
}

generatedNumber();
usersNumberOfTries.innerText = `Number of Tries: ${numberOfTries}`
const hints = document.createElement('div');
hints.innerText = ''
info.appendChild(hints);

const usersHighScore = document.createElement('p')
usersHighScore.innerText = `High Score: ${highScore}`
footer.appendChild(usersHighScore);

console.log(generatedRandomNumber)
enterButton.addEventListener('click', playGame)
restartGameButton.addEventListener('click', restartGame)

























