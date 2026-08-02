import express from 'express'
import cluster from 'cluster'
import os from 'os'
const app = express();
console.log(os.cpus().length);
// Start Server
const PORT = 3700;

app.use(express.json());

if(cluster.isPrimary){
    cluster.fork();
    cluster.fork();
}else{

    // API 1: Home API
app.get("/", (req, res) => {
    // CPU intensive delay
    let count = 0;

    for (let i = 0; i < 7000000000; i++) {
        count += i;
    }

    res.json({
        message: "Express server is running",
        result: count
    });
});


// API 2: Users API
app.get("/users", (req, res) => {
    const users = [
        {
            id: 1,
            name: "Sidhu",
            role: "Developer"
        },
        {
            id: 2,
            name: "John",
            role: "Designer"
        }
    ];

    res.json(users);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

}




