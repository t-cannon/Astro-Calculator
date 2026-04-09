// Write your JavaScript code here!
var planets = [
  ["Pluto", 0.06], ["Neptune", 1.148], ["Uranus", 0.917],
  ["Saturn", 1.139], ["Jupiter", 2.64], ["Mars", 0.3895],
  ["Moon", 0.1655], ["Earth", 1], ["Venus", 0.9032],
  ["Mercury", 0.377], ["Sun", 27.9]
];

var selectElement = document.getElementById("planets"); 
for (var i = 0; i < planets.length; i++) {
  var opt = new Option(planets[i][0]);
  selectElement.options.add(opt);
}

function calculateWeight(weight, planetName) {
  var newGravity = 0;
  for (var i = 0; i < planets.length; i++) {
    if (planetName == planets[i][0]) {
      newGravity = planets[i][1];
      break;
    }
  }
  return weight * newGravity;
}

function handleClickEvent() {
  var weight = parseFloat(document.getElementById("user-weight").value);
  var planetName = document.getElementById("planets").value;
  
  if (isNaN(weight)) {
    alert("Please enter a valid number for weight.");
    return;
  }

  var result = calculateWeight(weight, planetName);
  document.getElementById("output").innerHTML = 
    "If you were on " + planetName + ", you would weigh " + result.toFixed(2) + "lbs!";
}