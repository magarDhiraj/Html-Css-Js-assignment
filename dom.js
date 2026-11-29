// Q1. Change the heading text when the button is clicked.
document.getElementById("changeTextButton").addEventListener("click", function () {
    document.getElementById("welcomeHeading").textContent = "Welcome to JavaScript DOM!";
});

// Q2. Change the paragraph background color with three buttons.
let colorParagraph = document.getElementById("colorParagraph");

document.getElementById("redButton").addEventListener("click", function () {
    colorParagraph.style.backgroundColor = "red";
});

document.getElementById("greenButton").addEventListener("click", function () {
    colorParagraph.style.backgroundColor = "green";
});

document.getElementById("blueButton").addEventListener("click", function () {
    colorParagraph.style.backgroundColor = "blue";
});

// Q3. Change the password field type between password and text.
document.getElementById("togglePasswordButton").addEventListener("click", function () {
    let passwordInput = document.getElementById("passwordInput");
    let toggleButton = document.getElementById("togglePasswordButton");

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        toggleButton.textContent = "Hide Password";
    } else {
        passwordInput.type = "password";
        toggleButton.textContent = "Show Password";
    }
});

// Q4. Read the student's name and show a greeting.
document.getElementById("submitNameButton").addEventListener("click", function () {
    let studentName = document.getElementById("studentNameInput").value.trim();
    let result = document.getElementById("nameResult");

    if (studentName === "") {
        result.textContent = "Please enter a student's name.";
    } else {
        result.textContent = "Hello, " + studentName + "! Welcome to the class.";
    }
});

// Q5. Update the counter when the buttons are clicked.
let count = 0;
let counterValue = document.getElementById("counterValue");

document.getElementById("incrementButton").addEventListener("click", function () {
    count++;
    counterValue.textContent = count;
});

document.getElementById("decrementButton").addEventListener("click", function () {
    count--;
    counterValue.textContent = count;
});

document.getElementById("resetButton").addEventListener("click", function () {
    count = 0;
    counterValue.textContent = count;
});

// Q6. Change the image source from cat.svg to dog.svg.
let showingCat = true;

document.getElementById("changeImageButton").addEventListener("click", function () {
    let animalImage = document.getElementById("animalImage");

    if (showingCat) {
        animalImage.src = "dog.svg";
        animalImage.alt = "A simple drawing of a dog";
        showingCat = false;
    } else {
        animalImage.src = "cat.svg";
        animalImage.alt = "A simple drawing of a cat";
        showingCat = true;
    }
});

// Q7. Create a new list item and add it to the list.
document.getElementById("addItemButton").addEventListener("click", function () {
    let itemInput = document.getElementById("newItemInput");
    let itemName = itemInput.value.trim();

    if (itemName === "") {
        alert("Please enter an item first.");
        return;
    }

    let newItem = document.createElement("li");
    newItem.textContent = itemName;
    document.getElementById("shoppingList").appendChild(newItem);
    itemInput.value = "";
});

// Q8. Remove the last student, but do not try to remove from an empty list.
document.getElementById("removeStudentButton").addEventListener("click", function () {
    let studentList = document.getElementById("studentList");
    let message = document.getElementById("removeStudentMessage");

    if (studentList.lastElementChild) {
        studentList.lastElementChild.remove();
        message.textContent = "The last student was removed.";
    } else {
        message.textContent = "There are no students left in the list.";
    }
});

// Q9. Check the form fields and display an error or success message.
document.getElementById("registrationForm").addEventListener("submit", function (event) {
    event.preventDefault();

    let name = document.getElementById("registrationName").value.trim();
    let email = document.getElementById("registrationEmail").value.trim();
    let password = document.getElementById("registrationPassword").value.trim();
    let message = document.getElementById("validationMessage");

    if (name === "" || email === "" || password === "") {
        message.textContent = "Please fill in all fields.";
    } else if (name.length < 3) {
        message.textContent = "Name must contain at least 3 characters.";
    } else if (!email.includes("@")) {
        message.textContent = "Email must contain @.";
    } else if (password.length < 6) {
        message.textContent = "Password must contain at least 6 characters.";
    } else {
        message.textContent = "Registration Successful!";
    }
});

// Q10. Add CSS classes to change the heading and paragraph styles.
document.getElementById("applyStyleButton").addEventListener("click", function () {
    document.getElementById("domStyleHeading").classList.add("styled-heading");
    document.getElementById("domStyleParagraph").classList.add("styled-paragraph");
});
