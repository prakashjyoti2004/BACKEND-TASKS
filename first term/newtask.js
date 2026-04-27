const http = require('http');
const fs = require('fs');
const url = require('url');

const serv = http.createServer((req, res) => {
    const da = new Date();

    const myUrl = new URL(req.url, `http://${req.headers.host}`);
    const pathname = myUrl.pathname;

    fs.appendFile("newtask.txt", `${da}: Request received at ${pathname}\n`, (err) => {
        if (err) console.log(err);
    });

    switch(pathname) {
        case '/':
            res.end("Welcome to home page");
            break;
                    
        case '/about':
            res.end("Welcome to about us page");
            break;

        case '/contact':
            res.end("Welcome to contact us page");
            break;
        
        case '/service':
            res.end("Welcome to service page");
            break;

        case '/404':
            res.end("404:Page not found");

    }
});

serv.listen(3000, "localhost", () => {
    console.log("Server is listening on http://localhost:3000");
});