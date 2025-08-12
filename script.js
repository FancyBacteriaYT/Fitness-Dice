let choice;

function trigger() {
    document.getElementById("dice").textContent="..."
    setTimeout(roll, 3000);
}

function roll() {
    choice = Math.floor(Math.random() * 6) + 1;
    console.log(choice)

    if(choice === 1) {
        console.log("The User got 30 Russian Twists")
        document.getElementById("dice").textContent="30 Russian Twists"
    }
    else if (choice === 2) {
        console.log("The User got 10 Push Ups")
        document.getElementById("dice").textContent="10 Push Ups"
    }
    else if (choice === 3) {
        console.log("The User got 10 Burpees")
        document.getElementById("dice").textContent="10 Burpees"
    }
    else if (choice === 4) {
        console.log("The User got 15 crunches")
        document.getElementById("dice").textContent="15 Crunches"
    }
    else if (choice === 5) {
        console.log("The User got 20 Split Squats")
        document.getElementById("dice").textContent="20 Split Squats"
    }
    else if (choice === 6) {
        console.log("The User got 20 Squats")
        document.getElementById("dice").textContent="20 Squats"
    }
}

