const fs = require('fs');
 const resultFilter = ((req,res,next)=>{
    console.log("Middleware running...");
    req.name = "abc";
    next();
})

const logfile = ((req,res,next)=>{
console.log("Second Middleware running...");
const date = new Date();
fs.appendFile('log.txt',`${date.getDate()}/${date.getMonth()+1}/${date.getFullYear()}:${req.method} : ${req.path}`,(err)=>{
  if(err){
    console.log(err)};
    
  console.log("log file generated");
}

)
next();
})
module.exports = {resultFilter,logfile};