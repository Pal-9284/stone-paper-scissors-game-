let UserScore = 0;
let CompScore = 0;
let choices = document.querySelectorAll(".choice");
let comp = document.querySelector("#comp-score");
let user = document.querySelector("#user-score");
let msg = document.querySelector("#msg");

const generatecompchoice = ()=>{
    let options = ['rock', 'paper', 'scissors'];
    let idx = Math.floor(Math.random()*3)
    return options[idx]
}

const showWinner=(userChoice, compChoice, userWin)=>{
    if(userWin===true){
        UserScore++;
        user.innerText = UserScore;
        msg.innerText = `You win ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = 'green';
    }else{
        CompScore++;
        comp.innerText = CompScore;
        msg.innerText = `You lose ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = 'red'; 
    }
}
const playgame = (userChoice)=>{
    console.log("User Choice :", userChoice);
    let compChoice = generatecompchoice();
    console.log("Comp Choice :", compChoice);

    if(userChoice===compChoice){
        console.log("Game Draw");
        msg.style.backgroundColor = '';
        msg.innerText = `Game Was Draw`;
    }else{
        let userWin = true;
        if(userChoice==='rock'){
            userWin = compChoice==='paper'? false : true;
        }else if(userChoice==='paper'){
            userWin = compChoice === 'scissors' ? false : true;
        }else{
            userWin = compChoice === 'rock' ? false : true;
        }
        showWinner(userChoice, compChoice, userWin);
    }
}
choices.forEach((choice)=>{
    choice.addEventListener("click", ()=>{
        let userChoice = choice.getAttribute("id");
        playgame(userChoice);
    });
});