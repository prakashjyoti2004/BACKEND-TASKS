const express = require('express');
const app = express();

const {errorhandler} = require('./midleware/errorhandler.js');
app.use((req,res,next)=>{
    const error = new Error("Something went wrong");
    error.statusCode = 404;
    error.status = "Failed";  
   return next(error);
    res.send("Hello!");
})
app.use(errorhandler);
app.listen(3000,()=>{
    console.log("Server is listening at http://localhost:3000")
})