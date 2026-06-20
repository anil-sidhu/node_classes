import http from 'http'
import {v4} from 'uuid'
import displayColor,{lightColor} from './colors.js'


const server= http.createServer((req,resp)=>{
    resp.setHeader("content-type","text/json")
    resp.write("<h1>Heading</h1>");
    resp.write(displayColor()+"\n")
    resp.end(lightColor())
})
server.listen(4800,()=>{console.log("server 2 is running on port 4800")}) 