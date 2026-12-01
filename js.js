



let hours = document.querySelector("#hour");
let minutes = document.querySelector("#minutes");
let seconds = document.querySelector("#seconds");

let btnstart = document.querySelector("#start");
let btnstop = document.querySelector("#stop");
let btnrestart = document.querySelector("#restart");

let hoursTime = 0;
let minutesTime = 0;
let secondsTime = 0;

let interval = null;

// Update stopwatch display
function updateDisplay() {
    hours.innerHTML = String(hoursTime).padStart(2, "0");
    minutes.innerHTML = String(minutesTime).padStart(2, "0");
    seconds.innerHTML = String(secondsTime).padStart(2, "0");
}

// START BUTTON
btnstart.addEventListener("click", () => {

    if (interval !== null) {
        return;
    }

    interval = setInterval(() => {

        secondsTime++;

        if (secondsTime === 60) {
            secondsTime = 0;
            minutesTime++;
        }

        if (minutesTime === 60) {
            minutesTime = 0;
            hoursTime++;
        }

        updateDisplay();

    }, 1000);

});

// STOP BUTTON
btnstop.addEventListener("click", () => {

    clearInterval(interval);
    interval = null;

});

// RESTART BUTTON
btnrestart.addEventListener("click", () => {

    clearInterval(interval);
    interval = null;

    hoursTime = 0;
    minutesTime = 0;
    secondsTime = 0;

    updateDisplay();

});







