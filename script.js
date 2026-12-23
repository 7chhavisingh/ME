
// Computer Side logic: 
// Computer side logic:
// Declare variables for each choice, then pick a random number from 1 to 3
// (1 = Rock, 2 = Paper, 3 = Scissor).

// make three variables named rock paper siccors having the values in them respectively. make a function that randomply picks  between 1 to 3 if its 1 its rock if its 2 then its paper if its thre then its scissor


const rock = "Rock"
const paper = "Paper"
const scissor = "Scissor"
const rock = "Rock";
const paper = "Paper";
const scissor = "Scissor";

const getComputerChoice = () => {
    const randomNum = Math.floor((Math.random()*3)+1)
    const randomNum = Math.floor(Math.random() * 3) + 1;

    switch (randomNum) {
        case 1:
            return rock
            return rock;
        case 2:
            return paper
            return paper;
        case 3:
            return scissor
            return scissor;
    }
}



// step 2; User Choice
};

// take inpput from user, the input should be rock, paper or scissor. if input is other than rock paper or scissor take input again.
// Step 2: User choice
// Prompt for Rock, Paper, or Scissor; if invalid, ask again and return the valid retry.

const userInput = () => {
    const input = prompt("Chose Rock, Paper or Scissor", "")

    const input = prompt("Choose Rock, Paper, or Scissor", "");

    const inputValue = input[0].toUpperCase() + input.slice(1).toLowerCase();

    if (inputValue !== "Rock" && inputValue !== "Paper" && inputValue !== "Scissor") {

        alert("type the right option")
        userInput()
        alert("Type a valid option.");
        return userInput();
    }

    return inputValue
}



// step 3;

// create a game logic function: when computer choice is rock and user choice is rock make it draw , if the user choice is paper make it win , if the user choice is scissor make it lose.

let botChoice = getComputerChoice()
let userChoice = userInput()

console.log(botChoice,userChoice)

const gameLogic = () => {
    if (botChoice === userChoice) {
        return "Its a Draw"
    } else if (botChoice === "Rock" && userChoice === "Paper" || botChoice === "Paper" && userChoice === "Scissor" || botChoice === "Scissor" && userChoice === "Rock") { return "You Win"} else {
        return "You Lose"
    return inputValue;
};

// Step 3 & 4: Game loop and score tracking
// Keep scores and round logic inside playGame so each match starts fresh and runs 5 rounds.

const playGame = () => {
    let botScore = 0;
    let userScore = 0;

    for (let round = 1; round <= 5; round++) {
        // Pull fresh choices every round instead of reusing round 1's values.
        const botChoice = getComputerChoice();
        const userChoice = userInput();

        console.log(botChoice, userChoice);

        // Draw on matching choices; otherwise check the three winning pairs for the user.
        const gameLogic = () => {
            if (botChoice === userChoice) {
                return "It's a Draw";
            } else if (
                (botChoice === "Rock" && userChoice === "Paper") ||
                (botChoice === "Paper" && userChoice === "Scissor") ||
                (botChoice === "Scissor" && userChoice === "Rock")
            ) {
                return "You Win";
            } else {
                return "You Lose";
            }
        };

        const result = gameLogic();
        console.log(result);

        // Increment only the winner's score; draws leave both unchanged.
        const score = () => {
            if (result === "You Lose") {
                botScore += 1;
            } else if (result === "You Win") {
                userScore += 1;
            }
            return `Score: botScore = ${botScore} and userScore = ${userScore}`;
        };

        const scoreCount = score();
        console.log(scoreCount);
    }
}


const result = gameLogic()

console.log(result)
    if (userScore > botScore) {
        console.log(`Final Result: You Win! (${userScore} to ${botScore})`);
    } else if (botScore > userScore) {
        console.log(`Final Result: You Lose! (${botScore} to ${userScore})`);
    } else {
        console.log(`Final Result: It's a Draw! (${userScore} to ${botScore})`);
    }
};

playGame();