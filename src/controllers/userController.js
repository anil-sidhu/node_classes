
import express, { json } from "express"
import userData from "../models/productModel.js";
import dbConn from "../utils/dbConfig.js";
const app = express();
export const user = (req, resp) => {
    resp.send(userData)
}

export const dbUsers = async (req, resp) => {
    let [rows] = await dbConn.query("select * from users");
    console.log(rows);
    const response = { msg: 'data fetched', success: true, data: rows }
    resp.status(200).send(response)
}

export const addUser = (req, resp) => {
    console.log(req.body)
    userData.push(req.body)
    const response = { msg: 'new user added', success: true }
    resp.status(201).send(response)
}

export const addUserUI = (req, resp) => {
    resp.status(201).send(`
         <h2>User Form</h2>

    <form action="/user" method="POST">
        <label for="name">Name:</label><br>
        <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter your name"
            required
        >
        <br><br>

        <label for="email">Email:</label><br>
        <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            required
        >
        <br><br>

        <button type="submit">Submit</button>
    </form>`)
} 