// console.log("appple")
// global.console.log("other")
// global.process.stdout.write("apple \n")
const logger= require("./logger.js") 

function globalData(){
    logger.logWithTime("from global file")
}
globalData();
// process.stdin.on("data",(val)=>{
//     logger("input received")
//     console.log(val.toString().trim(),"and new")

//     process.exit()
// })