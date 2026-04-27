const errorhandler = (err,req,res,next)=>{
    err.statusCode = err.status ||500;
    err.status= err.statusCode || "error";
    res.status(stausCode).json({
        statusCode:err.statusCode,
        status:err.status,
        message:err.message
    })
}
module.exports = errorhandler;