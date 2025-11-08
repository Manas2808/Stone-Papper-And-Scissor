let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");


const UserScorePara = document.querySelector("#user_score");
const CompScorePara = document.querySelector("#comp_score");
console.log('Comp_Score', CompScorePara);

const drawGame = () =>{
    msg.innerText = "Game was Draw play Again!"
    msg.style.backgroundColor = "black";
    
};

const showWinner = (userWin,userChoice,CompChoice) =>{
    if (userWin){
        userScore++;
        UserScorePara.innerText = userScore;
        msg.innerText = `You Win! ${userChoice} beats ${CompChoice}`;
        msg.style.backgroundColor = "green";
    }else{
        compScore++;
        CompScorePara.innerText = compScore;
        msg.innerText = `You Lost ${CompChoice} beats ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
}

const genCompChoice = () => {
  const options = ["rock", "paper", "scissors"];
  const randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
};
const playgame = (userChoice    ) =>{
    console.log("User Choice : ",userChoice);
    const CompChoice = genCompChoice();
    console.log("Comp Choice : ",CompChoice);

    if(userChoice === CompChoice){
        drawGame();
    } else{
        let userWin = true;
        if(userChoice === "rock") {
            userWin = CompChoice === "paper"? false : true;
        }else if(userChoice === "paper"){
            userWin = CompChoice === "scissors" ? false : true;
        }else{
            userWin = CompChoice === "scissors" ? false : true;
        }

        showWinner(userWin,userChoice,CompChoice);
    };
};

choices.forEach((choice) =>{
    console.log(choice);
    choice.addEventListener("click", () =>{
        const userChoice = choice.getAttribute("id");
        // console.log("User Choice : ",userChoice);
        // console.log("Computer choice : ",generateCompChoice);
        playgame(userChoice);
    })
})





