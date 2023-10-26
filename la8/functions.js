let userName = prompt("What is your name?");
    // alert("Hello there, " + userName + "!");

document.getElementById("greeting").innerHTML = "Hello there, " + userName + "!";

function printPetMessage () {
    let petName;
    petName = document.getElementById("petName").value;
    console.log(petName);
    document.getElementById("petGreeting").innerHTML = "Hello there, " + petName + "!";
}

function computeArea () {
    let length = document.getElementById("length").value;
    let width = document.getElementById("width").value;
    let area = length * width;
    document.getElementById("area").innerHTML = "The area is: "+ area;
}

function computeSum () {
    let num1 = document.getElementById("num1").value;
    let num2 = document.getElementById("num2").value;
    let sum = parseFloat(num1) + parseFloat(num2);
    document.getElementById("sum").innerHTML = "Sum of " + num1 + " and " + num2 + " is: " + sum;
}

function convertTemp () {
    let temp = document.getElementById("temp").value;
    let celsius = temp * 9 / 5 + 32;
    document.getElementById("convertedTemp").innerHTML = "The temperature in Celsius is: " + celsius.toFixed(2) + " degrees.";
}