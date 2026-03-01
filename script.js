let student = ["Nicole", "Kidman", 15, [12, 11, 8], "15.10.2002"];

// let firstName = student["Nicole"];
// let lastName = student["Kidman"];
let [firstName, lastName, age, ...arr] = student;

alert(firstName); // Nicole
alert(lastName); // Kidman
alert(age);
console.log(arr);