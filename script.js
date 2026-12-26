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

function checkMatch() {
    const reddiff = Math.abs(targetRed - parseInt(redslider.value));
    const greendiff = Math.abs(targetGreen - parseInt(greenslider.value));
    const bluediff = Math.abs(targetBlue - parseInt(blueslider.value));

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

redbox.style.backgroundColor = `rgb(${redslider.value}, 0, 0)`;
greenbox.style.backgroundColor = `rgb(0, ${greenslider.value}, 0)`;
bluebox.style.backgroundColor = `rgb(0, 0, ${blueslider.value})`;
mixedBox.style.backgroundColor = `rgb(${redslider.value}, ${greenslider.value}, ${blueslider.value})`;


redslider.addEventListener("input", function () {
    redValue.textContent = redslider.value;
    redbox.style.backgroundColor = `rgb(${redslider.value}, 0, 0)`;
    mixedBox.style.backgroundColor = `rgb(${redslider.value}, ${greenslider.value}, ${blueslider.value})`;
    updateHexCode();

});

greenslider.addEventListener("input", function (){
    greenValue.textContent = greenslider.value;
    greenbox.style.backgroundColor = `rgb(0, ${greenslider.value}, 0)`;
    mixedBox.style.backgroundColor = `rgb(${redslider.value}, ${greenslider.value}, ${blueslider.value})`;
    updateHexCode();
});

blueslider.addEventListener("input", function (){
    bluebox.style.backgroundColor = `rgb(0, 0, ${blueslider.value})`;
    blueValue.textContent = blueslider.value;
    mixedBox.style.backgroundColor = `rgb(${redslider.value}, ${greenslider.value}, ${blueslider.value})`;
    updateHexCode();
});

checkmatch.addEventListener("click", checkMatch);
newcolour.addEventListener("click", generatenewcolour);

generatenewcolour();
updateHexCode();


