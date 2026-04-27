const reqAge = (req,res,next)=>{
    const age = req.query.age;
    if(!age){
        res.send("Please provide Your Age");
    }
    else if(age<18){
     res.send("You are not authorised for this page");
    }
    else{
       next();
    }
}

const reqRoll = (req,res,next)=>{
    const roll = req.query.roll;
    if(!roll){
        res.send("Please enter your roll number");
    }
    else if(roll<10){
        res.send("You are not authorised for this page");
    }
    else{
        next();
    }
}
module.exports = {reqAge,reqRoll};