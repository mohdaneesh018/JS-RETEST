1. 2D Array – Spiral Traversal
Question:
Write a program to print all elements of a 2D array in spiral order(clockwise).
    Input:
const matrix = [
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [9, 10, 11, 12],
    [13, 14, 15, 16]
];
Expected Output:
1 2 3 4 8 12 16 15 14 13 9 5 6 7 11 10

let matrix = [
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [9, 10, 11, 12],
    [13, 14, 15, 16]
];

const result = [];
let left = 0;
let right = matrix[0].length - 1;
let top = 0;
let bottom = matrix.length - 1;

function isSpiral(matrix) {
    while (left <= right && top <= bottom) {
        // left => right
        for (let i = left; i <= right; i++) {
            result.push(matrix[top][i]);
        }
        top++;

        // top => bottom
        for (let i = top; i <= bottom; i++) {
            result.push(matrix[i][right]);
        }
        right--;

        // right => left
        if (top <= bottom) {
            for (let i = right; i >= left; i--) {
                result.push(matrix[bottom][i]);
            }
            bottom--;
        }

        // bottom => top
        if (left <= right) {
            for (let i = bottom; i >= top; i--) {
                result.push(matrix[i][left]);
            }
            left++;
        }
    }
    return result;
}
console.log(isSpiral(matrix));





2. Array of Objects – Group by Department
Question:
You are given an array of employee objects.Write a program to group employees by
department and count how many employees belong to each department.
    Input:
const employees = [
    { name: "Amit", dept: "IT" },
    { name: "Riya", dept: "HR" },
    { name: "Meena", dept: "IT" },
    { name: "Sohan", dept: "Finance" },
    { name: "Raj", dept: "HR" }
];
Expected Output:
{
    IT: 2,
        HR: 2,
            Finance: 1
}

const employees = [
    { name: "Amit", dept: "IT" },
    { name: "Riya", dept: "HR" },
    { name: "Meena", dept: "IT" },
    { name: "Sohan", dept: "Finance" },
    { name: "Raj", dept: "HR" }
];

let count = {};
function isEmployees(count) {
    for (let name of employees) {
        const dept = name.dept;
        if (count[dept]) {
            count[dept]++;
        } else {
            count[dept] = 1;
        }
    }
    return count;
}
console.log(isEmployees(count));





️3. Flag Logic – Detect Increasing Pattern
Question:
Use a flag variable to check if all rows in a 2D array are strictly increasing(each number
greater than the previous in that row).
    Input:
const arr = [
    [1, 3, 5],
    [2, 4, 8],
    [10, 9, 12]
];
Output:
Not strictly increasing
    (If all rows are strictly increasing, output → “All rows are strictly increasing”)

const arr = [
    [1, 3, 5],
    [2, 4, 8],
    [10, 9, 12]
];





4. String Manipulation – Longest Word
Question:
Write a program to find the longest word in a given string.
Ignore punctuation and handle multiple spaces properly.
    Input:
const str = "JavaScript is an amazing programming language!";
Expected Output:
Longest word: programming

const str = "JavaScript is an amazing programming language!";
let givenStr = str.split(" ");
let longestWord = "";
for (let words of givenStr) {
    if (words.length > longestWord.length) {
        longestWord = words;
    }
}
console.log("Longest word:", longestWord);





5️. Array of Objects + String – Filter & Sort
Question:
Write a program to filter students whose names include a given substring(case
    insensitive) and then sort them alphabetically by name.
        Input:
const students = [
    { name: "Swaraj", score: 85 },
    { name: "Rohit", score: 90 },
    { name: "Samiksha", score: 88 },
    { name: "Samar", score: 92 },
    { name: "Anchal", score: 80 }
];
const keyword = "sa";
Expected Output:
Filtered and Sorted Students:
[
    { name: "Samiksha", score: 88 },
    { name: "Samar", score: 92 },
    { name: "Swaraj", score: 85 }
]

const students = [
    { name: "Swaraj", score: 85 },
    { name: "Rohit", score: 90 },
    { name: "Samiksha", score: 88 },
    { name: "Samar", score: 92 },
    { name: "Anchal", score: 80 }
];
const keyword = "sa";