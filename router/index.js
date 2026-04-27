const express = require('express');
const app = express();

const {reqAge,reqRoll} = require('./midleware/midleware.js');

const router = express.Router();
router.use(reqAge);

app.get('',(req,res)=>{
    res.send("Welcome to home page!");
})

app.get('/about',reqAge,(req,res)=>{
    res.send("Welcome to about page!");
})

router.get('/contact',reqRoll,(req,res)=>{
    res.send("Welcome to contact page!");
})

app.use(router);
app.listen(3000,()=>{
    console.log("Server is listening at http://localhost:3000")
})
