function greetStudent() {
    console.log('Hello, student! Welcome to the class.');
}

greetStudent();          

function greetStudents(my_name) {
    console.log(`Hello, ${my_name}!`); 
}
greetStudents("Jone");

function showGrade(f_name = "Not available", my_grade = "Not available") {
    console.log(`${f_name} got grade: ${my_grade}`); 
}

showGrade("Alice", "A"); 
showGrade();              

function checkScore(score) {
    if (score >= 0 && score <= 100) {
        console.log('Score is valid');
    } else {
       console.log('the function will return early.');
    }
}

checkScore(75); 
checkScore();  

function getFullName(first_name, last_name) {
    console.log(`${first_name}, ${last_name}`); 
}

getFullName("Jone", "Doe"); 

function getHighestNumber(...numbers) {
    if (numbers.length === 0) {
        return undefined;
    }
    return Math.max(...numbers);
}
console.log(getHighestNumber(10, 20, 30));         
console.log(getHighestNumber(10));                
console.log(getHighestNumber());                  
console.log(getHighestNumber(16, 14, 19, 22, 39)); 

const sayHi = function(name) {
    console.log(`Hi ${name}!`);
};

sayHi("Jone");

const sayhi = (name) => {
    console.log(`Hi ${name}!`);
};
sayHi("John");  

function multiplier(factor) {
    return (number) => factor * number;
}
const double = multiplier(2);
console.log(double(4));   

const triple = multiplier(3);
console.log(triple(5));  
function square(n) {
    return n * n;
}

function applyOperation(arr, operation) {
    return arr.map(operation);
}
const numbers = [1, 2, 3, 4];
const result = applyOperation(numbers, square);
console.log(result);








