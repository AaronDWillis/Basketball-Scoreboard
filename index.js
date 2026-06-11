let num1 = 0
let num2 = 0

let homeScore = document.getElementById("home")
let awayScore = document.getElementById("away")

homeScore.textContent = num1
awayScore.textContent = num2

function teamHighlight() {
    if (num1 > num2) {
        homeScore.style.color = "lime"
    } else {
        homeScore.style.color = "indianred"
    }
    if (num1 < num2) {
        awayScore.style.color = "lime"
    } else {
        awayScore.style.color = "indianred"
    }
}

function increment (party, count) {
    if (party === "home") {
        num1 += count
        homeScore.textContent = num1
    } else if (party === "away") {  
        num2 += count
        awayScore.textContent = num2
    }
    teamHighlight()
}

function newGame() {
    num1 = 0
    num2 = 0
    homeScore.textContent = 0
    awayScore.textContent = 0
    awayScore.style.color = "indianred"
    homeScore.style.color = "indianred"
}