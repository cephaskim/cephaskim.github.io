// phone number keypad
let display = document.getElementById("number-display");
let keypad = document.getElementById("keypad");
let callButton = document.querySelector(".phone-button");
let clearButton = document.querySelector(".key-clear");
let backButton = document.querySelector(".key-backspace");

let allKeys = document.querySelectorAll(".key");
let numberKeys = [];
for (let i = 0; i < allKeys.length; i++) {
  if (allKeys[i] != clearButton && allKeys[i] != backButton) {
    numberKeys.push(allKeys[i]);
    allKeys[i].dataset.number = allKeys[i].textContent;
  }
}

let phoneNumber = "";
let timer;

// inserts numbers into (___) ___-____
function showNumber() {
  let text = "(";
  for (let i = 0; i < 10; i++) {
    if (i < phoneNumber.length) {
      text = text + phoneNumber[i];
    } else {
      text = text + "_";
    }
    if (i == 2) {
      text = text + ") ";
    }
    if (i == 5) {
      text = text + "-";
    }
  }
  return text;
}

function updateDisplay() {
  clearTimeout(timer);
  display.textContent = showNumber();
}

// mixes up list
function mixUp(list) {
  let newList = [];
  let copy = list.slice();
  while (copy.length > 0) {
    let randomSpot = Math.floor(Math.random() * copy.length);
    newList.push(copy[randomSpot]);
    copy.splice(randomSpot, 1);
  }
  return newList;
}

// a random number gets copied every time a number is typed
function getNumbers() {
  let numbers = mixUp(["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]);
  let copies = phoneNumber.length;
  if (copies > 9) {
    copies = 9;
  }
  let repeated = numbers[0];
  for (let i = 0; i < copies; i++) {
    numbers[9 - i] = repeated;
  }
  return numbers;
}

// changes the numbers and moves them around
function shuffleKeys() {
  let newNumbers = getNumbers();

  for (let i = 0; i < numberKeys.length; i++) {
    numberKeys[i].textContent = newNumbers[i];
    numberKeys[i].dataset.number = newNumbers[i];
  }

  let mixedKeys = mixUp(numberKeys);
  for (let i = 0; i < 9; i++) {
    keypad.appendChild(mixedKeys[i]);
  }
  // AC and delete stay in the same spot
  keypad.appendChild(clearButton);
  keypad.appendChild(mixedKeys[9]);
  keypad.appendChild(backButton);

}

for (let i = 0; i < numberKeys.length; i++) {
  numberKeys[i].addEventListener("click", function () {
    if (phoneNumber.length < 10) {
      phoneNumber = phoneNumber + this.dataset.number;
    }
    updateDisplay();
    shuffleKeys();
  });
}

clearButton.addEventListener("click", function () {
  phoneNumber = "";
  updateDisplay();
  shuffleKeys();
});

backButton.addEventListener("click", function () {
  phoneNumber = phoneNumber.slice(0, -1);
  updateDisplay();
  shuffleKeys();
});

callButton.addEventListener("click", function () {
  clearTimeout(timer);
  if (phoneNumber.length < 10) {
    display.textContent = "That's not a full number";
    timer = setTimeout(updateDisplay, 500);
  } else {
    display.textContent = "Calling " + showNumber() 
  }
});

updateDisplay();
