const express = require('express');
const app = express();
const port = 3000;

app.get('/home', (req , res) =>{
    res.send("Home Page Open");
})
app.get('/Account', (req , res) =>{
    res.send("Account Page is Open");
})
app.get('/About', (req , res) =>{
    res.send("About Page is Open");
})
app.get('/Search', (req , res) =>{
    res.send("Search Result found");
})
app.get('/Search', (req , res) =>{
    console.log(req.query);
    res.send("Hello"+req.query.name);
})
app.get('/Search', (req , res) =>{
    console.log(req.query);
    res.send("<h1>Hello</h1>"+req.query.name);
})
app.listen(3000);