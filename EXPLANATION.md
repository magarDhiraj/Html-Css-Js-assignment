# Simple Guide to Explain the Assignment

Use these notes to understand the code before explaining it. Try running each question and then explain it in your own words.

## 1. Array Manipulation

An **array** stores several values in one variable. Each value has an index. The first index is `0`.

| Question | What the code does | Easy way to explain it |
|---|---|---|
| Q1 | Creates five names and uses a `for` loop. | The loop starts at index 0 and visits each student until it reaches the array length. |
| Q2 | Uses `push()` to add a fruit. | `push()` puts a new value at the end of an array. `prompt()` asks the user for the fruit. |
| Q3 | Uses `pop()` to remove a number. | `pop()` removes the last item from an array. |
| Q4 | Uses `shift()` to remove a city. | `shift()` removes the first item from an array. |
| Q5 | Uses `unshift()` to add a language. | `unshift()` puts a new item at the beginning of an array. |
| Q6 | Uses `includes()` to search for a name. | `includes()` checks whether a value is present and gives `true` or `false`. |
| Q7 | Adds all numbers with a loop. | I start `sum` at 0 and add each array value to it. |
| Q8 | Finds the largest number. | I first assume the first number is largest, then compare the other numbers with it. |
| Q9 | Changes the third subject. | Array indexes start at 0, so index 2 is the third item. |
| Q10 | Uses `reverse()`. | `reverse()` changes the order of the array so the last item comes first. |

## 2. Object Manipulation

An **object** stores related information as property and value pairs. For example, `name: "Ram"` is one property and its value.

| Question | What the code does | Easy way to explain it |
|---|---|---|
| Q1 | Creates a student object. | The object keeps the student's name, age, section and course together. |
| Q2 | Displays two employee properties. | Dot notation, such as `employee.name`, reads one property from an object. |
| Q3 | Adds book properties. | I use dot notation to create new properties called `publisher` and `pages`. |
| Q4 | Updates the mobile price and color. | I assign new values to properties that already exist. |
| Q5 | Deletes the car color. | The `delete` keyword removes a property from an object. |
| Q6 | Checks the email property. | The `in` operator checks whether a property name exists in an object. |
| Q7 | Displays object properties with a loop. | A `for...in` loop visits each property name, and `product[key]` reads its value. |
| Q8 | Adds all shopping prices. | The loop reads each price and adds it to the `total` variable. |
| Q9 | Changes the student's address. | `prompt()` gets the new address, and I assign it to `student.address`. |
| Q10 | Checks the student's marks. | An `if...else` statement checks whether the marks are at least 40. |

## 3. Functions

A **function** is a block of code that performs a task. It can receive information through parameters and send a result back using `return`.

| Question | What the code does | Easy way to explain it |
|---|---|---|
| Q1 | Creates and calls `greet()`. | Calling the function runs the code inside it. |
| Q2 | Sends a name to `displayName()`. | `name` is a parameter. `"Ram"` is the argument passed when the function is called. |
| Q3 | Adds two numbers. | The function receives two numbers and returns their sum. |
| Q4 | Finds a square. | A number is squared by multiplying it by itself. |
| Q5 | Finds a rectangle's area. | The function multiplies length by width and returns the answer. |
| Q6 | Checks even or odd. | `%` gives the remainder. An even number has a remainder of 0 when divided by 2. |
| Q7 | Finds the larger number. | `if`, `else if` and `else` compare the two values, including the equal case. |
| Q8 | Adds an array using a function. | The array is passed as a parameter, and a loop calculates the total. |
| Q9 | Returns a grade. | The function checks the marks from the highest grade range to the lowest. |
| Q10 | Uses an arrow function. | `=>` is the arrow-function symbol. This function multiplies two values and returns the result. |

## 4. DOM Manipulation

**DOM** means Document Object Model. The browser represents the HTML page as elements that JavaScript can select and change.

| Question | What the code does | Easy way to explain it |
|---|---|---|
| Q1 | Changes a heading. | `getElementById()` selects the heading, and `textContent` changes its text. |
| Q2 | Changes a paragraph's background. | The buttons change the paragraph's `style.backgroundColor`. |
| Q3 | Shows or hides a password. | The input type changes between `password` and `text`. |
| Q4 | Displays a greeting. | `.value` reads what the user typed, and `textContent` displays the message. |
| Q5 | Creates a counter. | A variable stores the number. The buttons increase, decrease or reset it. |
| Q6 | Changes a cat picture to a dog picture. | JavaScript changes the image element's `src` property. The pictures are local SVG files. |
| Q7 | Adds a list item. | `createElement("li")` creates a list item, and `appendChild()` puts it in the list. |
| Q8 | Removes the last student. | `lastElementChild` selects the last list item, and `remove()` deletes it. |
| Q9 | Checks registration details. | The program checks empty fields, name length, `@` in the email, and password length. |
| Q10 | Applies styles. | `classList.add()` adds CSS classes that change the heading and paragraph appearance. |

## 5. Common code used in these pages

- `document.getElementById("...")` selects an HTML element by its ID.
- `addEventListener("click", function () { ... })` runs code when a button is clicked.
- `.textContent` changes or reads the text inside an element.
- `.value` reads the value typed into an input field.
- `console.log()` prints a result in the browser's Console. The Arrays, Objects and Functions pages also show results on the webpage.
- `defer` in the script tag tells the browser to wait until the HTML has been read before running the JavaScript file.

## 6. A simple way to describe the whole project

"I made four pages for the assignment: Arrays, Objects, Functions and DOM. I used HTML to create the page content, CSS to style the pages, and JavaScript to perform the questions. Each question has a button or an input. When the user interacts with it, JavaScript runs the code and shows the result. I used basic loops, conditions, array methods, object properties, functions and DOM methods."

**Study tip:** Do not only memorise these notes. Open each `.js` file, change a sample value, run the page again, and check what changes. That will help you explain the code confidently.
