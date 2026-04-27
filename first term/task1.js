const url = require('url');
const http = require('http');
const fs = require('fs');

const newserv = http.createServer((req, res) => {
    const da = new Date();
    fs.appendFile("task.txt",`${da}and ${url.pathname}: New request received`);

    const myUrl = new URL(req.url, `http://${req.headers.host}`);
    const pathname = myUrl.pathname;
    
    switch(url.pathname)
    {
        case '/':
            res.end("Welcome to home page");
            break;
        
        case '/about':
            res.end("Welcome to about us age");
            break;

        case '/contact':
            res.end("Welcome to contact us page");

        default:
                res.end("Page not found");

    }


});
newserv.listen(3000, "localhost", ()=>
    { console.log("Server is listening on http://localhost:3000");})





// default:
//             res.statusCode = 404;
//             res.end("404: Page not found");