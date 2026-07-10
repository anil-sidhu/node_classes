import http from 'http';
import { users,products } from './database.js';
const server = http.createServer((req, resp) => {  
   if(req.url=="/users"){
     resp.end(JSON.stringify(users))
   }
   else if(req.url=="/products"){
     resp.end(JSON.stringify(products))
   }else{
    resp.end(JSON.stringify({success:false, msg:'no route found'}))
   }

})
server.listen(3400)

