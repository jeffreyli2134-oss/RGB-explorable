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


redbox.style.backgroundColor = `rgb(${redslider.value}, 0, 0)`;
greenbox.style.backgroundColor = `rgb(0, ${greenslider.value}, 0)`;
bluebox.style.backgroundColor = `rgb(0, 0, ${blueslider.value})`;
mixedBox.style.backgroundColor = `rgb(${redslider.value}, ${greenslider.value}, ${blueslider.value})`;


redslider.addEventListener("input", function () {
    redValue.textContent = redslider.value;
    redbox.style.backgroundColor = `rgb(${redslider.value}, 0, 0)`;
    mixedBox.style.backgroundColor = `rgb(${redslider.value}, ${greenslider.value}, ${blueslider.value})`;

});

greenslider.addEventListener("input", function (){
    greenValue.textContent = greenslider.value;
    greenbox.style.backgroundColor = `rgb(0, ${greenslider.value}, 0)`;
    mixedBox.style.backgroundColor = `rgb(${redslider.value}, ${greenslider.value}, ${blueslider.value})`;

});

blueslider.addEventListener("input", function (){
    bluebox.style.backgroundColor = `rgb(0, 0, ${blueslider.value})`;
    blueValue.textContent = blueslider.value;
    mixedBox.style.backgroundColor = `rgb(${redslider.value}, ${greenslider.value}, ${blueslider.value})`;
});



