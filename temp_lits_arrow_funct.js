// 1. create a multiline string using template literals
const message = `
welcome to module 1
This is a multiline string
Created using template literals
`;

console.log(message);
// 2. Create a function that uses template literals for HTML generation
const createCard = (name, age, course) => {
  return `
  <div class="card">
  <h2>${name}</h2>
  <p>Age: ${age}</p>
  <p>Course: ${course}</p>
  </div>

  `;

};

console.log(createCard("Asemahle", 22, "Frount-End Web Development"));

// 3. Convert regular functions to arrow functions
// Regular function
function add(a, b) {
  return a + b;
}

// Arrow function version
const addArrow = (a, b) => a + b;

const greet = (name) => `Hello, ${name}!`;
const square =(num) => num * num;

console.log(addArrow(5, 3));
console.log(greet("Student"));
console.log(square(4));

// 4. Use arrow functions with arrays methods
const numbers = [1, 2, 3, 4, 5, 6];

const doubled = numbers.map((num) => num * 2);
const evenNumbers = numbers.filter((num) => num % 2 === 0);
const sum = numbers.reduce((total, num) => total + num, 0);

console.log("Double:" , doubled);
console.log("Even numbers:" ,evenNumbers);
console.log("Sum:" , sum);