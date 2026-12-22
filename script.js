
let time = 25 * 60;
let timer;
let resetTimeout;
let running = false;
let sessions = 0;
let mode = "focus";

// Display Timer
function displayTime() {
    let min = Math.floor(time / 60);
    let sec = time % 60;

    document.getElementById("timer").innerText =
        String(min).padStart(2, "0") + ":" +
        String(sec).padStart(2, "0");

    let container = document.querySelector(".container");

    // Last 10 Seconds - Red Border
    if (time <= 10 && time > 0 && running) {
        container.classList.add("danger");
    } else {
        container.classList.remove("danger");
    }
}

// Change Theme
function changeTheme() {
    let body = document.body;
    let icon = document.getElementById("themeIcon");

    if (body.classList.contains("dark")) {
        body.classList.replace("dark", "light");
        icon.innerText = "🌙";
    } else {
        body.classList.replace("light", "dark");
        icon.innerText = "☀️";
    }
}

// Get Mode Time
function getModeTime() {
    if (mode === "focus") {
        return 25 * 60;
    } else if (mode === "short") {
        return 5 * 60;
    } else {
        return 15 * 60;
    }
}

// Set Mode
function setMode(selected) {
    pauseTimer();
    clearTimeout(resetTimeout);

    mode = selected;
    time = getModeTime();

    if (mode === "focus") {
        document.getElementById("status").innerText =
            "Time to Focus!";
    } else if (mode === "short") {
        document.getElementById("status").innerText =
            "Short Break!";
    } else {
        document.getElementById("status").innerText =
            "Long Break!";
    }

    hideMessage();
    displayTime();
}

// Start Timer
function startTimer() {
    if (running || time <= 0) return;

    clearTimeout(resetTimeout);

    running = true;
    hideMessage();
    displayTime();

    timer = setInterval(function() {

        if (time > 0) {
            time--;
            displayTime();
        }

        // Timer Completed
        if (time === 0) {
            pauseTimer();

            if (mode === "focus") {
                sessions++;

                document.getElementById("sessions").innerText =
                    sessions;
            }

            document.getElementById("status").innerText =
                "Time Completed!";

            let message =
                document.getElementById("floatingMessage");

            message.innerText = mode === "focus"
                ? "🎉 Focus completed! Take a break."
                : "☕ Break completed! Ready to focus?";

            message.classList.add("show");

            // Automatically Reset After 2 Seconds
            resetTimeout = setTimeout(function() {

                time = getModeTime();

                hideMessage();
                displayTime();

                document.getElementById("status").innerText =
                    mode === "focus" ? "Time to Focus!" :
                    mode === "short" ? "Short Break!" :
                    "Long Break!";

            }, 2000);
        }

    }, 1000);
}

// Pause Timer
function pauseTimer() {
    clearInterval(timer);
    running = false;

    document.querySelector(".container")
        .classList.remove("danger");
}

// Reset Timer
function resetTimer() {
    pauseTimer();
    clearTimeout(resetTimeout);

    time = getModeTime();

    hideMessage();
    displayTime();

    document.getElementById("status").innerText =
        "Timer Reset!";
}

// Hide Completion Message
function hideMessage() {
    let message =
        document.getElementById("floatingMessage");

    message.classList.remove("show");
    message.innerText = "";
}

// Initial Display
displayTime();
