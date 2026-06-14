const http = require('http');
const fs = require('fs');
const math = require('./math.js')

const server = http.createServer((req, resp) => {
    console.log(req.url);
    let fileName = req.url.replace("/", "");
    fs.writeFileSync(fileName+".txt","this is file for "+ req.url)
    if (req.url == "/home") {
        let result = math.sum(100,200);
        resp.end("user is visiting home page "+ result)
    }
    else if(req.url == "/api") {

        resp.end("this is api for user")
    } else {
        resp.end("this is node js app")
    }

})
server.listen(3400)

