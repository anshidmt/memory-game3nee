let flipSound = new Audio("flip2.mp3");
let winSound = new Audio("win2.mp3");
let symbols = ["🍎","🍎","🍌","🍌","🍇","🍇","🍒","🍒"];
symbols.sort(() => 0.5 - Math.random());

let board = document.getElementById("board");

let moves = 0;
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let matches = 0;

symbols.forEach(function(symbol){

let card = document.createElement("div");
card.className = "card";
card.dataset.symbol = symbol;
card.innerHTML = "?";


card.onclick = function(){

if(lockBoard || card === firstCard) return;

card.innerHTML = symbol;
flipSound.play();

if(!firstCard){
firstCard = card;
return;
}

secondCard = card;

moves++;
document.getElementById("moves").innerText = moves;

if(firstCard.dataset.symbol === secondCard.dataset.symbol){

matches++;

firstCard = null;
secondCard = null;

if(matches === 4){
setTimeout(function(){
winSound.play();
alert("Congratulations 🎉 You Won!");
},500);
}

}
else{

lockBoard = true;

setTimeout(function(){

firstCard.innerHTML = "?";
secondCard.innerHTML = "?";

firstCard = null;
secondCard = null;
lockBoard = false;

},1000);

}

};

board.appendChild(card);

});
function restartGame(){
location.reload();
}
function startGame(){

document.getElementById("start-screen").style.display = "none";
document.getElementById("game-container").style.display = "block";

}