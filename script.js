const redLight = document.querySelector("#red-light");
const yellowLight = document.querySelector("#yellow-light");
const greenLight = document.querySelector("#green-light");

const WHITE = "rgb(255, 255, 255)";

let delay = 1000;
let delayRed = 3000;
let delayYellow = 3000;
let delayGreen = 3000;

function colorTransition(light) {
  light.style.transition = "background-color 0.3s ease";
}

function getBGColor(light) {
  return window.getComputedStyle(light).getPropertyValue("background-color");
}

function lightOff(light) {
  colorTransition(light);
  light.style.backgroundColor = "white";
}

function isColorWhite(light) {
  if (getBGColor(light) == WHITE) {
    return true;
  } else {
    return false;
  }
}

function lightOn(light, color) {
  let delay = 0;
  if (color == "red") {
    light.style.backgroundColor = "red";
    delay = delayRed;
  } else if (color == "yellow") {
    light.style.backgroundColor = "yellow";
    delay = delayYellow;
  } else {
    light.style.backgroundColor = "green";
    delay = delayGreen;
  }
  setTimeout(lightOff, delay, light);
}

let count = 0;

// while (true) {
//   setTimeout(turnOnTrafficLights, delay * 4);
//   console.log(`test: ${count}`);
// }

function turnOnTrafficLights() {
  lightOn(redLight, "red");
}

for (let i = 0; i < 5; i++) {
  turnOnTrafficLights();
}

// redLight.style.backgroundColor = "red";
// redLight.style.transition = colorTransition;

// if (getBGColor(redLight) == WHITE) {
//   addColor(redLight, "red");
// }
// if (getBGColor(yellowLight) == WHITE) {
//   addColor(yellowLight, "yellow");
// }
// if (getBGColor(greenLight) == WHITE) {
//   addColor(greenLight, "green");
// }
