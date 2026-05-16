 //Q1: Declare and initialize an empty multidimensional array
function q1MultiArray() {
    let arr = [[], []];
    document.getElementById("q1Result").innerText = "Empty multidimensional array:\n" + JSON.stringify(arr);
}

// Q2: Multidimensional array representing matrix
function q2Matrix() {
    let matrix = [
        [0, 1, 2, 3],
        [1, 0, 1, 2],
        [2, 1, 0, 1]
    ];
    let output = "";
    for (let i = 0; i < matrix.length; i++) {
        output += matrix[i].join(" ") + "\n";
    }
    document.getElementById("q2Result").innerText = output;
}

// Q3: Print numeric counting from 1 to 10
function q3Counting() {
    let output = "";
    for (let i = 1; i <= 10; i++) {
        output += i + " ";
    }
    document.getElementById("q3Result").innerText = output;
}

// Q4: Multiplication table with user input
function q4Table() {
    let num = parseInt(document.getElementById("tableNum").value);
    let len = parseInt(document.getElementById("tableLen").value);
    let output = "Multiplication Table of " + num + ":\n";

    if (isNaN(num) || isNaN(len)) {
        document.getElementById("q4Result").innerText = "Please enter both values";
        return;
    }

    for (let i = 1; i <= len; i++) {
        output += num + " x " + i + " = " + (num * i) + "\n";
    }
    document.getElementById("q4Result").innerText = output;
}

// Q5: Print fruits array using for loop
function q5Fruits() {
    let fruits = ["apple", "banana", "mango", "orange", "strawberry"];
    let output = "";
    for (let i = 0; i < fruits.length; i++) {
        output += "Element at index " + i + " is " + fruits[i] + "\n";
    }
    document.getElementById("q5Result").innerText = output;
}

// Q6: Generate all series
function q6Series() {
    let output = "";

    // a. Counting
    output += "a. Counting: ";
    for (let i = 1; i <= 15; i++) {
        output += i + (i < 15? ", " : "\n");
    }

    // b. Reverse counting
    output += "b. Reverse counting: ";
    for (let i = 10; i >= 1; i--) {
        output += i + (i > 1? ", " : "\n");
    }

    // c. Even
    output += "c. Even: ";
    for (let i = 0; i <= 20; i += 2) {
        output += i + (i < 20? ", " : "\n");
    }

    // d. Odd
    output += "d. Odd: ";
    for (let i = 1; i <= 19; i += 2) {
        output += i + (i < 19? ", " : "\n");
    }

    // e. Series
    output += "e. Series: ";
    for (let i = 2; i <= 20; i += 2) {
        output += i + "k" + (i < 20? ", " : "");
    }

    document.getElementById("q6Result").innerText = output;
}

// Q7: Search by user input in array
function q7Search() {
    let A = ["cake", "apple pie", "cookie", "chips", "patties"];
    let item = document.getElementById("searchItem").value.toLowerCase();
    let found = false;

    for (let i = 0; i < A.length; i++) {
        if (A[i].toLowerCase() === item) {
            found = true;
            break;
        }
    }

    if (found) {
        document.getElementById("q7Result").innerText = item + " is found in the list";
    } else {
        document.getElementById("q7Result").innerText = "We are sorry. " + item + " is not found in the list";
    }
}

// Q8: Find largest number
function q8Largest() {
    let A = [24, 53, 78, 91, 12];
    let largest = A[0];

    for (let i = 1; i < A.length; i++) {
        if (A[i] > largest) {
            largest = A[i];
        }
    }

    document.getElementById("q8Result").innerText = "Array: " + A.join(", ") + "\nLargest number is: " + largest;
}

// Q9: Find smallest number
function q9Smallest() {
    let A = [24, 53, 78, 91, 12];
    let smallest = A[0];

    for (let i = 1; i < A.length; i++) {
        if (A[i] < smallest) {
            smallest = A[i];
        }
    }

    document.getElementById("q9Result").innerText = "Array: " + A.join(", ") + "\nSmallest number is: " + smallest;
}

// Q10: Multiples of 5 from 1 to 100
function q10Multiples() {
    let output = "Multiples of 5:\n";
    for (let i = 5; i <= 100; i += 5) {
        output += i + " ";
    }
    document.getElementById("q10Result").innerText = output;
}