// Store the current passenger count
let count = 0

// Select the element that displays previous entries
let saveEl = document.getElementById("save-el")

// Select the element that displays the current count
let countEl = document.getElementById("count-el")

// Increase the passenger count by one
function increment() {
    count += 1
    countEl.textContent = count
}

// Save the current count and reset the counter
function save() {
    let countStr = count + " - "
    saveEl.textContent += countStr
    countEl.textContent = 0
    count = 0
}