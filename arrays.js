// This function prints the answer on the page and in the browser console.
function showArrayOutput(questionId, message) {
    document.getElementById(questionId + "-output").textContent = message;
    console.log(message);
}

// Q1. Create and display an array using a for loop.
document.getElementById("array-q1").addEventListener("click", function () {
    let students = ["Ram", "Sita", "Hari", "Gita", "John"];
    let result = "Student names:\n";

    for (let i = 0; i < students.length; i++) {
        result += students[i] + "\n";
    }

    showArrayOutput("array-q1", result);
});

// Q2. Add a new fruit at the end using push().
document.getElementById("array-q2").addEventListener("click", function () {
    let fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];
    let newFruit = prompt("Enter a new fruit name:");

    if (newFruit === null || newFruit.trim() === "") {
        showArrayOutput("array-q2", "No fruit was entered.");
        return;
    }

    fruits.push(newFruit.trim());
    showArrayOutput("array-q2", "Updated fruits: " + fruits.join(", "));
});

// Q3. Remove the last number using pop().
document.getElementById("array-q3").addEventListener("click", function () {
    let numbers = [10, 20, 30, 40, 50, 60];
    numbers.pop();
    showArrayOutput("array-q3", "Updated array: " + numbers.join(", "));
});

// Q4. Remove the first city using shift().
document.getElementById("array-q4").addEventListener("click", function () {
    let cities = ["Kathmandu", "Pokhara", "Lalitpur", "Biratnagar", "Butwal"];
    cities.shift();
    showArrayOutput("array-q4", "Remaining cities: " + cities.join(", "));
});

// Q5. Add a language at the beginning using unshift().
document.getElementById("array-q5").addEventListener("click", function () {
    let languages = ["JavaScript", "Java", "C", "C++"];
    languages.unshift("Python");
    showArrayOutput("array-q5", "Updated languages: " + languages.join(", "));
});

// Q6. Search for a student name using includes().
document.getElementById("array-q6").addEventListener("click", function () {
    let students = ["Ram", "Sita", "Hari", "Gita", "John", "Mina", "Bikash", "Anu"];
    let searchName = prompt("Enter the student name to search:");

    if (searchName === null || searchName.trim() === "") {
        showArrayOutput("array-q6", "No name was entered.");
        return;
    }

    if (students.includes(searchName.trim())) {
        showArrayOutput("array-q6", "Student Found");
    } else {
        showArrayOutput("array-q6", "Student Not Found");
    }
});

// Q7. Find the total using a for loop.
document.getElementById("array-q7").addEventListener("click", function () {
    let numbers = [10, 20, 30, 40, 50];
    let sum = 0;

    for (let i = 0; i < numbers.length; i++) {
        sum = sum + numbers[i];
    }

    showArrayOutput("array-q7", "Total Sum: " + sum);
});

// Q8. Find the largest number by comparing each value.
document.getElementById("array-q8").addEventListener("click", function () {
    let numbers = [12, 45, 7, 89, 23, 56, 10];
    let largest = numbers[0];

    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] > largest) {
            largest = numbers[i];
        }
    }

    showArrayOutput("array-q8", "Largest Number: " + largest);
});

// Q9. Array positions start at 0, so the third subject is at index 2.
document.getElementById("array-q9").addEventListener("click", function () {
    let subjects = ["English", "Mathematics", "Science", "Computer", "Nepali"];
    subjects[2] = "JavaScript";
    showArrayOutput("array-q9", "Updated subjects: " + subjects.join(", "));
});

// Q10. Reverse the array using reverse().
document.getElementById("array-q10").addEventListener("click", function () {
    let numbers = [10, 20, 30, 40, 50];
    numbers.reverse();
    showArrayOutput("array-q10", "Reversed array: " + numbers.join(", "));
});
