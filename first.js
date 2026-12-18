// console.log("Hello from Node.js!");

// let name = "Sakshi";
// let age = 21;

// console.log(name);
// console.log(age);

import fs from "node:fs";
fs.writeFileSync("myInfo.txt","sakshi singh\npython course\nKMT girls college")
const data = fs.readFileSync("myInfo.txt","utf8");
console.log(data);