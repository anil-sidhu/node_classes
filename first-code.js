
const fs= require('fs')
// fs.writeFileSync("hello.txt","hey")
fs.writeFile("apple.txt","test",(err)=>{
console.log("apple");

});
console.log("node js");
fs.unlinkSync('apple.txt')