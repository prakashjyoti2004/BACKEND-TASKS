const http = require("http");
const fs = require('fs');

http.createServer((req, res) => {
    const logData = `${Date.now()}: New Request Recorded\n`;

   if(request.url ==='/favicon.ico'){
    response.writehead(204);
    response.end();
    return;
   }
   const date = new Data().toLocaleString();
    fs.appendFile("log.txt", logData, (err) => {
        if (err) console.log(err);
    });

    res.setHeader("Access-Control-Allow-Origin", "*"); 
    
    res.write("Server Started Successfully");
    res.end();

}).listen(8000, 'localhost', () => {
    console.log("Server is listening on http://localhost:8000");
});
