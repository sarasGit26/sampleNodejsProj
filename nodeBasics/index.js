// var emp =[ {
//     "empID": 1234,
//     "empAddress": "delhi",
//     "empLocation" : "Noida",
//     "empSalary" : 40000,
//     "Currency": "INR"
// },
//  {
//     "empID": 1234,
//     "empAddress": "delhi",
//     "empLocation" : "Noida",
//     "empSalary" : 40000,
//     "Currency": "INR"
// },
//  {
//     "empID": 1234,
//     "empAddress": "delhi",
//     "empLocation" : "Noida",
//     "empSalary" : 40000,
//     "Currency": "INR"
// },
//  {
//     "empID": 1234,
//     "empAddress": "delhi",
//     "empLocation" : "Noida",
//     "empSalary" : 40000,
//     "Currency": "INR"
// }
// ]
// console.log(emp);
// console.log(emp.empLocation);

var afruits =  ["mango", "banana", "jackFruit"];
console.log(afruits);
afruits.push("pineapple");
console.log(afruits);
afruits.pop();
console.log(afruits);
afruits.splice(2,0,"tomato");

console.log(afruits);
afruits.splice(0,1, "orange");
console.log(afruits);
let newFruits = afruits.splice(1,0,"tomato");
 console.log(newFruits);