const express = require("express");
const Path = require("path");
const app = express();

const public = Path.join(__dirname,'./public');
console.log(public);
app.use(express.static(public));
app.listen(8000,()=>{
    console.log("Server listening at http://localhost:8000/");
});
