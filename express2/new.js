const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
app.use(express.static('public'));

app.use((req,res,next)=>{
    const user = req.query.name||'Koi toh';
    const info = `${user} aaya tha at ${new Date().toString()}\n`;
    fs.appendFile('log.txt',info,(err)=>{
        if(err){
            console.log("Error hai",err);
        }
    })
    next();
})
app.get('/',(req,res)=>{
    const user = req.query.name;
    if(user){
        console.log(`Swagat hai ${user}`);
    }
    const page=path.join(__dirname,'public','main.html');
    res.sendFile(page);
})
app.get('/contact',(req,res)=>{
    const page=path.join(__dirname,'contact.html');
    res.sendFile(page);
})

app.get('/about',(req,res)=>{
    const page=path.join(__dirname,'about.html');
    res.sendFile(page);
})
app.listen(3000,()=>{
    console.log("Server is listening at http://localhost:3000");
})