let cards = []
let sum = 0
let isAlive = false
let hasBlackJack = false
let massage = ""
let messageEl = document.querySelector(".message-el")
let cardsEl = document.querySelector(".cards-el")
let sumEl = document.querySelector(".sum-el")
let player = {
    name: "Mohammad",
    chips: 1 + "B"
}
let playerEl = document.querySelector(".player-name-chips")

function getRandomCard() {
    let randomCard = Math.ceil(Math.random() * 13)
    if (randomCard === 1) {
        return 11
    } else if (randomCard > 10) {
        return 10
    } else {
        return randomCard
    }
}

function renderTheGame() {
    cardsEl.textContent = "Cards : "
    for (let i = 0; i < cards.length; i++) {
        cardsEl.textContent += cards[i] + " "
    }

    sumEl.textContent = "Sum : " + sum
    if (sum === 21) {
        hasBlackJack = true
        message = "You've got Blackjack!"
    } else if (sum <= 20) {
        message = "Do you want to draw a new card?"
    } else {
        message = "You're out of the game!"
        isAlive = false
    }
    messageEl.textContent = message
}

function startGameButton() {
    isAlive = true
    hasBlackJack = false
    let firstCard = getRandomCard()
    let secondCard = getRandomCard()
    cards = [firstCard, secondCard]
    sum = firstCard + secondCard
    renderTheGame()
}

function newCardButton() {
    if (isAlive === true && hasBlackJack === false) {
        let card = getRandomCard()
        cards.push(card) 
        sum += card
        renderTheGame()
    }
}

playerEl.textContent = player.name + " : $" + player.chips