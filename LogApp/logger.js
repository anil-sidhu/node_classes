const fs = require('fs')
const logger = (message) => {
    fs.appendFile("app.log", message + "\n", (error) => {
        if(error){
            console.log(error);
            
        }else{
            console.log("msg logged",message);
        }
    })
}


const logWithTime = (message) => {
    const now = new Date();


let time= "date "+now.toLocaleDateString() +" and time "+now.toLocaleTimeString();
    fs.appendFile("app.log ", message + time + "\n", (error) => {

        if(error){
            console.log(error);
            
        }else{
            console.log("msg logged",message);
        }
    })
}
module.exports = logger;
module.exports.logWithTime=logWithTime