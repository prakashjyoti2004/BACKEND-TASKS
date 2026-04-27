const { name } = require('ejs');
const express = require('express');
const app = express();

app.set('view engine','ejs');

const ResFilter = require('./middleware');
app.use(resultFilter);
app.use(logfile);
app.use((req,res,next)=>{
    console.log("MiddleWare working successfully",req.name);
next();
 })

app.get('',(req,res)=>{
    let student={
        name:"Jyoti Prakash",
        roll:2415000743,
        email:'abc@gmail.com',
        age:20,
        hobbies:['Cricket','Codding','Listening Music','Travelling']
    }
    //res.render('home',{student});
    res.render('home',{stu:student});
})
app.listen(3000,()=>{
    console.log("Server is listening at http://localhost:3000")
})