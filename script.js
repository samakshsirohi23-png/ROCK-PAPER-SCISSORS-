 let userScore=0;
 let compScore=0;

 const choices=document.querySelectorAll('.choice');
 const msg= document.querySelector('#msg');

 const userScorePara=document.querySelector('#user-score');
 const compScorePara=document.querySelector('#comp-score');


 genCompChoice = ()=>{
    const options= ['rock','paper','scissors'];
    const RandIdx= Math.floor(Math.random()*3);
   return options[RandIdx]};

   const showWinner =(userWin,userChoice,compChoice)=>{
    if(userWin){
        userScore++;
        userScorePara.innerText=userScore;
        console.log('you win!');
        msg.innerText= `You Win!, ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor= 'green';
    }else{
        compScore++;
        compScorePara.innerText=compScore;
        console.log('you lose');
        msg.innerText=`You lose!,${compChoice} beats ${userChoice}`;
        msg.style.backgroundColor= '#c1121f';
    }
   }
    
 const playGame= (userChoice)=>{
    const compChoice=genCompChoice();
    console.log('comp choice=',compChoice);
    
    
if(compChoice=== userChoice){
    console.log("game was a draw");
    msg.innerText="The Match is a draw"
    msg.style.backgroundColor='#48cae4'
}else{
    let userWin=true;
    if(userChoice=== 'rock'){
        userWin=compChoice==='paper' ? false:true;
    }else if(userChoice==='paper'){
        userWin=compChoice=== 'scissors'? false:true;
    }else{
        userWin =compChoice=== 'rock'? false:true;
    }
    showWinner(userWin,userChoice,compChoice);
}
 };
choices.forEach((choice)=> {
    choice.addEventListener('click',() =>{
        const userChoice =choice.getAttribute('id');
        playGame(userChoice);
    });
});
