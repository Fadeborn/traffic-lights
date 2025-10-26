const timeOfWork = 5000; //ms
const WHITE = "rgb(255, 255, 255)";

const redLight = document.querySelector("#red-light");
const yellowLight = document.querySelector("#yellow-light");
const greenLight = document.querySelector("#green-light");
const redCount = document.querySelector("#red-count");
const greenCount = document.querySelector("#green-count");

function getBGColor(light) {
  return window.getComputedStyle(light).getPropertyValue("background-color");
}

function lightOff(light) {
  light.style.backgroundColor = WHITE;
}

const decTimer = (light) => {
  light.innerHTML = timeOfWork / 1000;
  let counter = timeOfWork / 1000 - 1;
  const interval = setInterval(() => {
    if (counter > 0) {
      light.innerHTML = `${counter--}`;
    } else {
      clearInterval(interval);
      light.innerHTML = "";
    }
  }, 1000);
};

const setOfLight = (light, color) => {
  lightOn(light, color);
  decTimer(light);
};

function lightOn(light, color) {
  light.style.backgroundColor = color;
}

const start = () => {
  setOfLight(redLight, "red");
  setTimeout(lightOff, timeOfWork, redLight);

  setTimeout(lightOn, timeOfWork - 2000, yellowLight, "yellow");
  setTimeout(lightOff, timeOfWork, yellowLight);

  setTimeout(setOfLight, timeOfWork, greenLight, "green");
  setTimeout(lightOff, timeOfWork * 2, greenLight);

  setTimeout(lightOn, timeOfWork * 2 - 3000, yellowLight, "yellow");
  setTimeout(lightOff, timeOfWork * 2, yellowLight);
};

start();

setInterval(start, timeOfWork * 2);

// EventLoop

// let delayRed = 5000;
// let delayYellow = 5000;
// let delayGreen = 5000;
// let allDealay = delayRed + delayYellow ** 2 + delayGreen;

// while (true) {
//   start();
// }
// const turnOnRed = setInterval(() => {
//   if (isColorWhite(redLight)) {
//     lightOn(redLight, "red");
//   } else {
//     lightOff(redLight);
//   }
// }, delayRed);

// const turnOnYellow = setInterval(() => {
//   if (isColorWhite(yellowLight)) {
//     lightOn(yellowLight, "yellow");
//   } else {
//     lightOff(yellowLight);
//   }
// }, delayRed - delayYellow);

// const turnOnGreen = setInterval(() => {
//   if (isColorWhite(greenLight)) {
//     lightOn(greenLight, "green");
//   } else {
//     lightOff(greenLight);
//   }
// }, delayGreen + delayYellow + delayRed);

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
