let userScore=0;
let CompScore=0;

let choices=document.querySelectorAll(".choice");
let msg=document.querySelector(".msg");
let userScorepara=document.querySelector("#userch");
let compScorepara=document.querySelector("#compch");



const genComputerChoice=()=>{
   const options=["rock","paper","scissors"];
   const randidx=Math.floor(Math.random()*3);
   return options[randidx];
}
const drawGame=()=>{
   console.log("game was draw. play again!");
    msg.innerText="game was draw";
    msg.style.backgroundColor="gray";
   // msg.style.color="black";

}
const showWinner=(userWin,userChoice,compchoice)=>{
    if(userWin){
      userScore++;
      userScorepara.innerText=userScore;
      console.log("you win..");
      msg.innerText=` Congrats! you won!... your ${userChoice} beats ${compchoice}`;
      msg.style.backgroundColor="green";
      

    }else{
      CompScore++;
      compScorepara.innerText=CompScore;
      console.log("you lose");
      msg.innerText=`you lose!...${compchoice} beats your ${userChoice}`;
      msg.style.backgroundColor="red";

    }
}
const playGame=(userChoice)=>{
   console.log("choice was clicked",userChoice);
   const compchoice=genComputerChoice();
   console.log("computer choice was",compchoice);
   if(userChoice===compchoice){
      //draw
      drawGame();
   }else{

     let userWin=true;
    if(userChoice==="rock"){
      //paper, scissor
      userWin= compchoice==="paper"?false:true;
    }else if(userChoice==="paper"){
      //rock,scissor
      userWin=compchoice==="scissor"?false:true;
    }else{
       userWin=compchoice==="rock"?false:true;
    }
   showWinner(userWin ,userChoice, compchoice);
 }
   
}
choices.forEach((choice)=>{
 console.log(choice);
 choice.addEventListener("click",()=>{
    const userChoice=choice.getAttribute("id");
    
    playGame(userChoice);
 });

});
  
