let userChoice = 0;
let compChoice = 0;

let choices = document.querySelectorAll(".choice");
let userscore = document.querySelector("#user-score");
let compscore = document.querySelector("#comp-score");
let msg = document.querySelector("#msg")
let msgcontainer = document.querySelector(".msg-container");

const showWinner = (userchoos, compchoos, userwin)=>{
    if(userwin){
        userChoice++;
        userscore.innerText = userChoice;
        msg.innerText =`You win ${userchoos} beats ${compchoos}`
        msg.style.backgroundColor = 'green';
        
    }else{
        compChoice++;
        compscore.innerText = compChoice;
        msg.innerText = `You lose ${userchoos} beats ${compchoos}`
        msg.style.backgroundColor = 'red';
    }
}

const gencompchoice=()=>{
    const options = ['rock', 'paper', 'scissors']
    const idx = Math.floor(Math.random() *3)
    return options[idx]
}

const playgame=(userchoos)=>{
    console.log("User Choice :", userchoos);
    let compchoos = gencompchoice()
    console.log("Comp Choice :", compchoos);

    if(userchoos == compchoos){
        console.log("Game Was Draw")
        msg.innerText = `Game Was Draw`;
        msg.style.backgroundColor = '';
    }else{
        let userwin = true;
        if(userchoos==='rock'){
            userwin = compchoos==='paper' ? false : true;
        }else if (userchoos==='paper') {
            userwin = compchoos==='scissors' ? false : true;
        } else {
            userwin = compchoos ==='rock' ? false : true;
        }
        showWinner(userchoos, compchoos, userwin);
    }
}

choices.forEach((choice)=>{
    choice.addEventListener("click", ()=>{
        const userchoos = choice.getAttribute("id")
        
        playgame(userchoos);
    })
})