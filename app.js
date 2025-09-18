// --------------------------(Chapter 23-25 : String Methods)----------------------------

// Q1.
var nationality = "Pakistani";
var indexN = nationality.indexOf("n");

document.write("String: " + nationality + "<br>");
document.write("Index of 'n': " + indexN + "<br><br>");

// Q2. 
var text = "Hello World";
var lastIndexL = text.lastIndexOf("l");

document.write("String: " + text + "<br>");
document.write("Last index of 'l': " + lastIndexL + "<br><br>");

// Q3
var word = "Pakistani";
var charAt3 = word.charAt(3);

document.write("String: " + word + "<br>");
document.write("Character at index 3: " + charAt3 + "<br><br>");

// Q4
var city = "Hyderabad";

var newCity = city.replace("Hyder", "Islam");

document.write("City: " + city + "<br>");
document.write("After replacement: " + newCity + "<br><br>");

// Q5
var message = "Ali and Sami are best friends. They play cricket and football together.";

var newMessage = message.replaceAll(/and/g, "&");

document.write("Message: " + message + "<br>");
document.write("After replacement: " + newMessage + "<br><br>");

// Q6
var num = "472";

var num1 = Number(num);

document.write("Value: " + num + "<br>");
document.write("Type: " + typeof num + "<br>");

document.write("Value: " + num1 + "<br>");
document.write("Type: " + typeof num1 + "<br><br>");

// Q7
var userInput = prompt("Enter any word: ").toUpperCase();

document.write(userInput + "<br><br>");

// Q8
var userInput = prompt("Enter any word: ");

var titleCaseInput = userInput.charAt(0).toUpperCase() + userInput.slice(1).toLowerCase();

document.write("User input: " + userInput + "<br>");
document.write("Title case: " + titleCaseInput + "<br><br>");

// Q9
var num = 35.36;

var str = num.toString();

var result = str.replace(".", "");

document.write("Number: " + num + "<br>");
document.write("Result: " + result + "<br><br>");

// Q10
var username = prompt("Enter your username:");
var isValid = true;

for (var i = 0; i < username.length; i++) {
    var ch = username.charAt(i);
    if (ch === "!" || ch === "," || ch === "." || ch === "@") {
        isValid = false;
        break;
    }
}

if (isValid) {
    document.write("Username stored successfully: " + username + "<br><br>");
} else {
    alert("Please enter a valid username without special symbols [@ , . !]");
}

// Q11
 var A = ["cake", "apple pie", "cookie", "chips", "patties"];

    var userInput = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?");

    var found = false;

    for (var i = 0; i < A.length; i++) {
      if (A[i].toLowerCase() === userInput.toLowerCase()) {
        document.write(userInput + " is available at index " + i + " in our bakery <br> <br>");
        found = true;
        break;
      }
    }

    if (!found) {
      document.write("We are sorry. " + userInput + " is not available in our bakery <br> <br>");
    }

// Q13
var userInput = prompt("Enter something:");
var lastChar = userInput.charAt(userInput.length - 1);

document.write("User input: " + userInput + "<br>");
document.write("Last character of input: " + lastChar + "<br><br>");

// ---------------------------------(Chapter 26-30: Math Methods)------------------------------------------

// Q1
var positiveInt = + prompt("Enter a positive Integar");
var round = (Math.round(positiveInt));
var floor = (Math.floor(positiveInt));
var ceil = (Math.ceil(positiveInt));

document.write("number: " + positiveInt + "<br>");
document.write("round off value: " + round + "<br>");
document.write("floor value: " + floor + "<br>");
document.write("ceil value: " + ceil + "<br><br>");

// Q2
 var negativeInt = + prompt("Enter a negative Integar");
var round = (Math.round(negativeInt));
var floor = (Math.floor(negativeInt));
var ceil = (Math.ceil(negativeInt));

document.write("number: " + negativeInt + "<br>");
document.write("round off value: " + round + "<br>");
document.write("floor value: " + floor + "<br>");
document.write("ceil value: " + ceil + "<br><br>");

// Q4
var dice = Math.ceil(Math.random() * 6);

document.write("Random dice value: " + dice + "<br><br>");

// Q5
var coin = Math.ceil(Math.random() * 2);

if (coin === 1) {
    document.write(coin + "<br> random coin value: Tails" + "<br><br>");
} else {
    document.write(coin + "<br> random coin value: Heads" + "<br><br>");
}

// Q6
var randomNumber = Math.ceil(Math.random() * 100);

document.write("random number between 1 and 100: " + randomNumber + "<br><br>");

// Q7
var userInput = prompt("Enter your weight (e.g. 50, 50kgs, 50.2kgs, 50.2kilograms):");

var weight = parseFloat(userInput);

document.write("The weight of user is " + weight + " kilograms" + "<br><br>");

// Q8
var secretNumber = 7;
var guessNumber = + prompt("Guess a secret number from 1-10");

if(secretNumber === guessNumber){
    alert("Congratulation, it is correct!")
}
else{
    alert("Try again...")
}