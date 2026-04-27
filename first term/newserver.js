const http = require('http')
const nserv = http.createServer((req, res) => {
    console.log(req);
    res.end("welcome to server node js");

});

nserv.listen(4000, "localhost", ()=>{
    console.log("Server is listening on http://localhost:4000");
})

