let firstNumber = Number(prompt("What is the first number?"));
let secondNumber = Number(prompt("What is the second number?"));
let choice = prompt("Operation? + - * / %?");

switch (choice) {
    case "+":
        console.log(firstNumber+secondNumber);
        break;
    case "-":
        console.log(firstNumber-secondNumber);
        break;
    case "*":
        console.log(firstNumber*secondNumber);
        break;
    case "/":
        if (secondNumber !== 0) {
            console.log(firstNumber/secondNumber);
        }
        else {
            console.log("Error");
        }
        break;
    case "%":
        if (secondNumber%2 === 0) {
            console.log("Even");
        } else {
            console.log("Odd");
        }
        break;

    default:
        console.log("Error choice");
        break;



}