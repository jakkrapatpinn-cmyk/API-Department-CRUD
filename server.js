const express = require('express');
const app = express();
const port = 3001;


app.use(express.json());


let users = [
    { id: 1, name: "Pakin"},
    { id: 2, name: "Jakkrapat"},
];


app.get("/", (req, res) => {
    res.send("<h1>Hello My name is Jakkrapat</h1>");
});


app.get("/users", (req, res) => {
    res.send(users);
});


app.post("/users", (req, res) => {
    let newUser = {
        id: users.length + 1,
        name: req.body.name,
    };
    users.push(newUser);
    res.send(newUser);
});


app.listen(port, () => {
    console.log("Server Starting on port", port);
});