import mysql from 'mysql2/promise';
const dbConn= await mysql.createConnection({
    host:"127.0.0.1",
    user:'root',
    password:'',
    database:'node-2026',
    port:3307
})

export default dbConn



