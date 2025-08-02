let player = {
  
  name: "Promise: ",
  chips: 200
}
let cards = []
let sum = 0
let hasBlackJack = false
let isAlive = false
let message = ""
let messageEl = document.getElementById("message-el")
// let sumEl = document.getElementById("sum-el")
let sumEl = document.querySelector("#sum-el")
let cardEl = document.querySelector("#card-el")
let newcardEl = document.getElementById("sms")
console.log("newcardEl")
let startGame = renderGame

let playerEl = document.getElementById("player-el")
playerEl.textContent = player.name + "$" + player.chips

function getRandomCard(){
 let randomNumber = Math.floor(Math.random() * 13) + 1

  if(randomNumber > 10){
      return 10
    }else if(randomNumber === 1){
      return 11
    }else{
      return randomNumber
    }

  }
function newcard(){

  if(hasBlackJack === false && isAlive === false){
    let card = getRandomCard()
    sum += card
    cards.push(card)
    console.log(cards)
    renderGame()
  
    console.log("button clicked")
    newcardEl.textContent = "Drawing a new card from deck!"
  }

}

function renderGame(){
  let firstCard = getRandomCard()
  let secondCard = getRandomCard()
  cards = [firstCard, secondCard]
  sum = firstCard + secondCard

if(sum <= 20){
  message = "Do you want to draw a new card?"
}else if(sum === 21){
  message = "Wohoo! You've got blackjack!"
  hasBlackJack = true
}else{
  message = "You're out of the game!"
  isAlive = false
}

cardEl.textContent = "Cards: "
for(let i = 0; i < cards.length; i ++){
  cardEl.textContent += cards[i] + " "
}
sumEl.textContent = "Sum: " + sum
messageEl.textContent = message

}


