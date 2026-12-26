const redslider = document.getElementById("redslider");
const greenslider = document.getElementById("greenslider");
const blueslider = document.getElementById("blueslider");

const redValue = document.getElementById("redvalue");
const greenValue = document.getElementById("greenvalue");
const blueValue = document.getElementById("bluevalue");

const redbox = document.getElementById("redbox");
const greenbox = document.getElementById("greenbox");
const bluebox = document.getElementById("bluebox");

const mixedBox = document.getElementById("mixed-box");

const targetbox = document.getElementById("challenge-box");
const checkmatch = document.getElementById("check-match-btn");
const result = document.getElementById("challenge-result");
const newcolour = document.getElementById("new-colour-btn");

const hexCodeDisplay = document.getElementById("hexvalue");

const presetButtons = document.querySelectorAll(".preset-btn");
const presetNote = document.getElementById("preset-note");

// Part 3 game sliders & boxes
const gameRedSlider = document.getElementById("game-redslider");
const gameGreenSlider = document.getElementById("game-greenslider");
const gameBlueSlider = document.getElementById("game-blueslider");

const gameRedValue = document.getElementById("game-redvalue");
const gameGreenValue = document.getElementById("game-greenvalue");
const gameBlueValue = document.getElementById("game-bluevalue");

const gameRedBox = document.getElementById("game-redbox");
const gameGreenBox = document.getElementById("game-greenbox");
const gameBlueBox = document.getElementById("game-bluebox");
const gameMixedBox = document.getElementById("game-mixed-box");

let targetRed = 0;
let targetGreen = 0;
let targetBlue = 0;

let round = 1;
let score = 0;
let highscore = Number(localStorage.getItem("highscore")) || 0;

function generatenewcolour() {
    targetRed = Math.floor(Math.random() * 256);
    targetGreen = Math.floor(Math.random() * 256);
    targetBlue = Math.floor(Math.random() * 256);
    targetbox.style.backgroundColor = `rgb(${targetRed}, ${targetGreen}, ${targetBlue})`;
}

function toHex(value) {
    return Number(value).toString(16).padStart(2, '0').toUpperCase();
}

function updateHexCode() {
    const r = toHex(redslider.value);
    const g = toHex(greenslider.value);
    const b = toHex(blueslider.value);
    hexCodeDisplay.textContent = `#${r}${g}${b}`;
}

function updateMixerDisplay() {
    redValue.textContent = redslider.value;
    greenValue.textContent = greenslider.value;
    blueValue.textContent = blueslider.value;

    redbox.style.backgroundColor = `rgb(${redslider.value}, 0, 0)`;
    greenbox.style.backgroundColor = `rgb(0, ${greenslider.value}, 0)`;
    bluebox.style.backgroundColor = `rgb(0, 0, ${blueslider.value})`;
    mixedBox.style.backgroundColor = `rgb(${redslider.value}, ${greenslider.value}, ${blueslider.value})`;

    updateHexCode();
}

function updateGameMixer() {
    gameRedValue.textContent = gameRedSlider.value;
    gameGreenValue.textContent = gameGreenSlider.value;
    gameBlueValue.textContent = gameBlueSlider.value;

    gameRedBox.style.backgroundColor = `rgb(${gameRedSlider.value}, 0, 0)`;
    gameGreenBox.style.backgroundColor = `rgb(0, ${gameGreenSlider.value}, 0)`;
    gameBlueBox.style.backgroundColor = `rgb(0, 0, ${gameBlueSlider.value})`;
    gameMixedBox.style.backgroundColor = `rgb(${gameRedSlider.value}, ${gameGreenSlider.value}, ${gameBlueSlider.value})`;
}

function checkMatch() {
    const reddiff = Math.abs(targetRed - parseInt(gameRedSlider.value));
    const greendiff = Math.abs(targetGreen - parseInt(gameGreenSlider.value));
    const bluediff = Math.abs(targetBlue - parseInt(gameBlueSlider.value));

    let accuracy = ((765 - (reddiff + greendiff + bluediff)) / 765) * 100;
    result.textContent = `Congratulations! You matched the colour with ${accuracy.toFixed(2)}% accuracy.`;

    score += accuracy;
    round++;

    if (round > 5) {
        if (score > highscore) {
            highscore = score;
            localStorage.setItem("highscore", highscore);
        }
        endgame();
    } else {
        generatenewcolour();
    }
}

function endgame() {
    result.textContent = `Game Finished! Your total score is: ${score.toFixed(2)} out of 500. Your high score is: ${highscore.toFixed(2)}`;
    round = 1;
    score = 0;
}

presetButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        redslider.value = button.dataset.r;
        greenslider.value = button.dataset.g;
        blueslider.value = button.dataset.b;

        updateMixerDisplay();
        presetNote.textContent = button.dataset.note;
    });
});

redslider.addEventListener("input", updateMixerDisplay);
greenslider.addEventListener("input", updateMixerDisplay);
blueslider.addEventListener("input", updateMixerDisplay);

gameRedSlider.addEventListener("input", updateGameMixer);
gameGreenSlider.addEventListener("input", updateGameMixer);
gameBlueSlider.addEventListener("input", updateGameMixer);

checkmatch.addEventListener("click", checkMatch);
newcolour.addEventListener("click", generatenewcolour);

updateMixerDisplay();
updateGameMixer();
generatenewcolour();
