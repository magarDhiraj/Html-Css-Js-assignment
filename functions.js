// This function displays the answer on the page and in the browser console.
function showFunctionOutput(questionId, message) {
    document.getElementById(questionId + "-output").textContent = message;
    console.log(message);
}

// Q1. A simple function with no parameters.
function greet() {
    return "Welcome to JavaScript Programming!";
}

document.getElementById("function-q1").addEventListener("click", function () {
    showFunctionOutput("function-q1", greet());
});

// Q2. The name is passed into the function as a parameter.
function displayName(name) {
    return "Hello, " + name + "! Welcome to the class.";
}

document.getElementById("function-q2").addEventListener("click", function () {
    showFunctionOutput("function-q2", displayName("Ram"));
});

// Q3. Add two numbers and display the answer.
function addNumbers(number1, number2) {
    return number1 + number2;
}

document.getElementById("function-q3").addEventListener("click", function () {
    let sum = addNumbers(10, 20);
    showFunctionOutput("function-q3", "Sum: " + sum);
});

// Q4. Multiply a number by itself to find its square.
function findSquare(number) {
    return number * number;
}

document.getElementById("function-q4").addEventListener("click", function () {
    showFunctionOutput("function-q4", "Square: " + findSquare(5));
});

// Q5. Calculate the area and return the result.
function calculateArea(length, width) {
    return length * width;
}

document.getElementById("function-q5").addEventListener("click", function () {
    let area = calculateArea(10, 5);
    showFunctionOutput("function-q5", "Area: " + area);
});

// Q6. The remainder (%) is 0 when a number is even.
function checkEvenOdd(number) {
    if (number % 2 === 0) {
        return "Even Number";
    } else {
        return "Odd Number";
    }
}

document.getElementById("function-q6").addEventListener("click", function () {
    showFunctionOutput("function-q6", checkEvenOdd(7));
});

// Q7. Compare two numbers and handle the case where they are equal.
function findLargest(number1, number2) {
    if (number1 > number2) {
        return "Largest Number: " + number1;
    } else if (number2 > number1) {
        return "Largest Number: " + number2;
    } else {
        return "Both numbers are equal.";
    }
}

document.getElementById("function-q7").addEventListener("click", function () {
    showFunctionOutput("function-q7", findLargest(25, 40));
});

// Q8. Use a for loop to add all the numbers in an array.
function calculateSum(numbers) {
    let sum = 0;

    for (let i = 0; i < numbers.length; i++) {
        sum = sum + numbers[i];
    }

    return sum;
}

document.getElementById("function-q8").addEventListener("click", function () {
    let numbers = [10, 20, 30, 40, 50];
    let result = calculateSum(numbers);
    showFunctionOutput("function-q8", "Total Sum: " + result);
});

// Q9. Return a grade based on the student's marks.
function calculateGrade(marks) {
    if (marks < 0 || marks > 100) {
        return "Invalid marks";
    } else if (marks >= 90) {
        return "A+";
    } else if (marks >= 80) {
        return "A";
    } else if (marks >= 70) {
        return "B";
    } else if (marks >= 60) {
        return "C";
    } else if (marks >= 50) {
        return "D";
    } else {
        return "F";
    }
}

document.getElementById("function-q9").addEventListener("click", function () {
    let grade = calculateGrade(85);
    showFunctionOutput("function-q9", "Student Grade: " + grade);
});

// Q10. An arrow function returns the multiplication result.
const multiplyNumbers = (number1, number2) => {
    return number1 * number2;
};

document.getElementById("function-q10").addEventListener("click", function () {
    let result = multiplyNumbers(5, 4);
    showFunctionOutput("function-q10", "Multiplication: " + result);
});
