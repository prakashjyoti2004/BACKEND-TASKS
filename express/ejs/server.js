const express = require('express');
const app = express();

app.set('view engine','ejs');

app.get('/',(req,res)=>{
    let username = "Rahul";
    let a = 300;
    let b = 40;
    res.render('new',{user:username,A:a,B:b});
})
app.listen(3000,()=>{
       console.log("Server is running at http://localhost:3000");
})