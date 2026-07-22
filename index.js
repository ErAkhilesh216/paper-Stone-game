let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg=document.querySelector("#msg")

const userScorePara = document.querySelector("#user-score"); //Access the user score

const compScorePara= document.querySelector("#comp-score");

// Computer/ Ai Generate Random choice 
const genCompChoice = () => {
    const option = ["rock", "paper", "scissors"] // create a array to store a data
    const randIdx = Math.floor(Math.random() * 3)
    return option[randIdx];
}

// Draw condition

const drawGame = () => {
    console.log("Game was Draw")
    msg.innerText = "Match Was Draw! Please Play again";
    msg.style.background ="Red"
}


// Winner show  function 
const showWinner = (userWin,userchoice,compchoice) => {
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore
        console.log("You win")
        msg.innerText= `Congrulations ! You Win Your, ${userchoice} beats ${compchoice}`;
        msg.style.background="green";
    }
    else {
        compScore++;
        compScorePara.innerText = compScore;
        console.log("You Lose!")
        msg.innerText = `Sorry! You Lose , ${compchoice} beats Your ${userchoice}`;
        msg.style.background = "Blue";
    }
}

// user Choice score

const playGame = (userchoice) => {
    console.log("UserChoice = ", userchoice);
    //Generate Ai, Computer choice -> Modular
    const compChoice = genCompChoice()
    console.log("Comp/Ai choice = ", compChoice);
    if (userchoice === compChoice) {
        // Draw Match
        drawGame()
    }
    else {
        let userWin = true;
        if (userchoice === "rock") {
            //scissors, paper
            userWin = compChoice === "paper" ? false : true;
        }
        else if (userchoice === "paper") {
            // rock,scissor
            userWin = compChoice === "scissor" ? false : true;
        }
        else {
            //rock,paper
            userWin = compChoice === "rock" ? false :true;
        }
        showWinner(userWin ,userchoice,compChoice)
    }
    
}

// User Score choice
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id")
        // console.log("Choice was clicked",userchoice)
        playGame(userchoice);
    })
})