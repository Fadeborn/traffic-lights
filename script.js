const redLight = document.querySelector("#red-light");
const yellowLight = document.querySelector("#yellow-light");
const greenLight = document.querySelector("#green-light");

const WHITE = "rgb(255, 255, 255)";

const delayThreeSec = 3000;
let delayRed = 5000;
let delayYellow = 5000;
let delayGreen = 5000;
let allDealay = delayRed + delayYellow ** 2 + delayGreen;

function getBGColor(light) {
  return window.getComputedStyle(light).getPropertyValue("background-color");
}

function lightOff(light) {
  light.style.backgroundColor = WHITE;
}

function isColorWhite(light) {
  if (getBGColor(light) == WHITE) {
    return true;
  } else {
    return false;
  }
}

function lightOn(light, color) {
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
}

const turnOnRed = () =>
  setInterval(() => {
    if (isColorWhite(redLight)) {
      lightOn(redLight, "red");
    } else {
      lightOff(redLight);
    }
  }, delayRed);

const turnOnYellow = () =>
  setInterval(() => {
    if (isColorWhite(yellowLight)) {
      lightOn(yellowLight, "yellow");
    } else {
      lightOff(yellowLight);
    }
  }, delayRed - delayYellow);

const turnOnGreen = () =>
  setInterval(() => {
    if (isColorWhite(greenLight)) {
      lightOn(greenLight, "green");
    } else {
      lightOff(greenLight);
    }
  }, delayGreen + delayYellow + delayRed);

// let count = 0;

// while (true) {
//   setTimeout(turnOnTrafficLights, delay * 4);
//   console.log(`test: ${count}`);
// }

// function turnOnTrafficLights() {
//   lightOn(redLight, "red");
// }

// for (let i = 0; i < 5; i++) {
//   turnOnTrafficLights();
// }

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
