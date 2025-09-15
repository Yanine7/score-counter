let scoreHome = 0
let scoreGuest = 0 
const scoreHomeEl = document.getElementById("score-home")
const scoreGuestEl = document.getElementById("score-guest")

function addHome(points) {
    scoreHome += points
    scoreHomeEl.textContent = scoreHome
}
function addGuest(points) {
    scoreGuest += points
    scoreGuestEl.textContent = scoreGuest
}
function reset() {
    scoreGuestEl.textContent = 0
    scoreHomeEl.textContent = 0
    scoreGuest = 0
    scoreHome = 0   
}
