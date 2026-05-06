const fs = require("fs");
const fileExt= require('./fileExtension.js')
console.log(fileExt.getFileExt());
const files = fs.readdirSync('./');

console.log(files);


