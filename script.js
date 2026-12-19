const redslider = document.getElementById("redSlider");
const greenslider = document.getElementById("greenSlider");
const blueslider = document.getElementById("blueSlider");

const redValue = document.getElementById("redValue");
const greenValue = document.getElementById("greenValue");
const blueValue = document.getElementById("blueValue");

redslider.addEventListener("input", function () {
    redValue.textContent = redSlider.value;
});

greenslider.addEventListener("input", function (){
    greenValue.textContent = greenSlider.value;
});

blueslider.addEventListener("input", function (){
    blueValue.textContent = blueSlider.value;
});