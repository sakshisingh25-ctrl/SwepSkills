// const profile ={
//     name: "John Doe",
//     age: 30,
//     department: "Engineering",
//     salary: 75000,
//     isActive: true,
// }
// console.log(profile.name)
// profile.department="Marketing"
// profile.city="New York"
// delete profile.age
// console.log(profile)

// const student = {
//     name: "Sakshi",
//     email: "sakshi@gmail.com",
//     course: "Full Stack Development",

//     address: {
//         city: "Raigarh",
//         state: "Chhattisgarh",
//         country: "India"
//     }
// };
// console.log(student.address.city);
// console.log(student.address.country);
// student.address.city = "Bilaspur";
// student.address.pincode = "495001";
// console.log(student);

// const person = [{
//     id: 1,
//     name: "John Doe",
//     department: "Engineering",
//     salary: 75000,
//     isActive: true
// },
// {
//     id: 2,
//     name: "Jane Smith",
//     department: "Marketing",
//     salary: 60000,
//     isActive: false
// },
// {
//     id: 3,
//     name: "Mike Johnson",
//     department: "Sales",
//     salary: 55000,
//     isActive: true
// },
// ]
// console.log(person[0].name);
// console.log(person[1].department);
// person[2].salary = 85000;
// person.push({
//     id: 4,
//     name: "Emily Davis",
//     department: "Finance",
//     salary: 70000,
//     isActive: true
// });
// console.log(person);

// const employees = [
//     { id: 1, name: "Aman", salary: 30000 },
//     { id: 2, name: "Priya", salary: 40000 },
//     { id: 3, name: "Rahul", salary: 50000 }
// ];
// employees.push({ id: 4, name: "Neha", salary: 60000 });
// console.log(employees[3].name);
// employees[1].salary=35000;
// console.log(employees.length);
// console.log(employees);

// const students = [
//     { id: 1, name: "Aman", marks: 85 },
//     { id: 2, name: "Priya", marks: 92 },
//     { id: 3, name: "Rahul", marks: 76 },
//     { id: 4, name: "Neha", marks: 88 }
// ];
// students.forEach(function(student) {
//      console.log(student.name);
//      console.log(student.marks);
//      console.log(student.name + " scored " + student.marks + " marks.");
// });

// const products = [
//     { id: 1, name: "Laptop", price: 50000 },
//     { id: 2, name: "Mobile", price: 20000 },
//     { id: 3, name: "Headphones", price: 2000 },
//     { id: 4, name: "Keyboard", price: 1500 }
// ];
// const totalprice = products.map(function(product){
//     return product.name;
// });
// console.log(totalprice);
// const totalprice2 = products.map(function(product){
//     return product.price;
// });
// console.log(totalprice2);
// const totalprice3 = products.map(function(product){
//     return product.name + " costs " + product.price;
// });
// console.log(totalprice3);

// const students = [
//     { id: 1, name: "Aman", marks: 85 },
//     { id: 2, name: "Priya", marks: 92 },
//     { id: 3, name: "Rahul", marks: 45 },
//     { id: 4, name: "Neha", marks: 35 },
//     { id: 5, name: "Karan", marks: 76 }
// ];
// const data = students.filter(function(student){
//     return student.marks>60;
// });
// console.log(data);
// const data2 = students.filter(function(student){
//     return student.marks <50;
// });
// console.log(data2);
// const data3 = students.filter(function(student){
//     return student.marks >= 80;
// });
// console.log(data3);
// const data4 = students.filter(function(student){
//     return student.name === "Priya";
// });
// console.log(data4);

// const employees = [
//     { id: 1, name: "Aman", salary: 25000, department: "IT" },
//     { id: 2, name: "Priya", salary: 45000, department: "HR" },
//     { id: 3, name: "Rahul", salary: 35000, department: "IT" },
//     { id: 4, name: "Neha", salary: 55000, department: "Finance" },
//     { id: 5, name: "Karan", salary: 20000, department: "HR" }
// ];

// const data = employees.filter(function(employee){
//     return employee.salary > 30000;
// });
// console.log(data);
// const data2 = data.map(function(employee){
//     return employee.name;
// });
// console.log(data2);
// data2.forEach(function(employee){{
//     console.log(employee.name)}});
// const data3 = data2.filter(function(employee){
//     return employee.department === "IT";
// });
// console.log(data3);


// function digit(a,b,callback){
//     let result = a*b
//     callback(result)
// }
// function solve(answer){
//     console.log("answer is :" , answer)
// }
// digit(12,5,solve)

// const work = new Promise (function(resolve,reject){
//     let paymentSuccess = true;
//     if(paymentSuccess){
//         setTimeout(() => {
//             resolve("payment successful");
//         }, 20000);
//     }else{
//         reject("payment failed");
//     }
// });
// work.then(function(message){
//     console.log(message)
// }).catch(function(error){
//     console.log(error)
// })
// const work = new Promise(function(resolve, reject) {
//     resolve(10)});
//     work.then(function(result) {
//         console.log (result)
//         return result * 2;
//     })
//     .then(function(result) {
//         console.log (result)
//         return result * 3;
//     })
//     .then(function(result){
//         console.log(result)
//     });
// function sum(a,b){
//     console.log(a+b)
// }
// sum(10,20)
function multiply(a,b){
    return a*b;
}
module.exports = multiply;