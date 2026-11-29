// This function displays an answer on the page and in the browser console.
function showObjectOutput(questionId, message) {
    document.getElementById(questionId + "-output").textContent = message;
    console.log(message);
}

// Q1. Create an object and display its properties.
document.getElementById("object-q1").addEventListener("click", function () {
    let student = {
        name: "Ram",
        age: 20,
        section: "A",
        course: "JavaScript"
    };

    let result = "Name: " + student.name + "\n";
    result += "Age: " + student.age + "\n";
    result += "Section: " + student.section + "\n";
    result += "Course: " + student.course;
    showObjectOutput("object-q1", result);
});

// Q2. Access only the name and salary properties.
document.getElementById("object-q2").addEventListener("click", function () {
    let employee = {
        name: "John",
        age: 25,
        salary: 30000,
        department: "IT"
    };

    let result = "Name: " + employee.name + "\nSalary: " + employee.salary;
    showObjectOutput("object-q2", result);
});

// Q3. Add two new properties using dot notation.
document.getElementById("object-q3").addEventListener("click", function () {
    let book = {
        title: "JavaScript Basics",
        author: "David",
        price: 500
    };

    book.publisher = "ABC Publication";
    book.pages = 250;
    showObjectOutput("object-q3", JSON.stringify(book, null, 2));
});

// Q4. Update two existing properties.
document.getElementById("object-q4").addEventListener("click", function () {
    let mobile = {
        brand: "Samsung",
        model: "Galaxy A15",
        price: 25000,
        color: "Black"
    };

    mobile.price = 30000;
    mobile.color = "Blue";
    showObjectOutput("object-q4", JSON.stringify(mobile, null, 2));
});

// Q5. Remove a property using delete.
document.getElementById("object-q5").addEventListener("click", function () {
    let car = {
        brand: "Toyota",
        model: "Corolla",
        year: 2022,
        color: "White"
    };

    delete car.color;
    showObjectOutput("object-q5", JSON.stringify(car, null, 2));
});

// Q6. Use the in operator to check for the email property.
document.getElementById("object-q6").addEventListener("click", function () {
    let user = {
        username: "admin",
        email: "admin@gmail.com",
        password: "12345"
    };

    if ("email" in user) {
        showObjectOutput("object-q6", "Email property exists");
    } else {
        showObjectOutput("object-q6", "Email property does not exist");
    }
});

// Q7. Use a for...in loop to display each property and its value.
document.getElementById("object-q7").addEventListener("click", function () {
    let product = {
        name: "Laptop",
        brand: "Dell",
        price: 80000,
        quantity: 5
    };

    let result = "";

    for (let key in product) {
        result += key + ": " + product[key] + "\n";
    }

    showObjectOutput("object-q7", result.trim());
});

// Q8. Add all prices using a for...in loop.
document.getElementById("object-q8").addEventListener("click", function () {
    let shoppingCart = {
        laptop: 80000,
        mouse: 1500,
        keyboard: 2500,
        headphones: 3000
    };

    let total = 0;

    for (let product in shoppingCart) {
        total = total + shoppingCart[product];
    }

    showObjectOutput("object-q8", "Total Price: " + total);
});

// Q9. Get a new address with prompt() and update the object.
document.getElementById("object-q9").addEventListener("click", function () {
    let student = {
        name: "Ram",
        age: 20,
        section: "A",
        address: "Kathmandu"
    };

    let newAddress = prompt("Enter the student's new address:");

    if (newAddress === null || newAddress.trim() === "") {
        showObjectOutput("object-q9", "No new address was entered.");
        return;
    }

    student.address = newAddress.trim();
    showObjectOutput("object-q9", JSON.stringify(student, null, 2));
});

// Q10. Check the student's marks with an if...else statement.
document.getElementById("object-q10").addEventListener("click", function () {
    let student = {
        name: "Hari",
        age: 21,
        section: "B",
        marks: 85
    };

    if (student.marks >= 40) {
        showObjectOutput("object-q10", "Student Passed");
    } else {
        showObjectOutput("object-q10", "Student Failed");
    }
});
