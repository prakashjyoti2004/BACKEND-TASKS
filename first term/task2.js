const fs = require('fs');
const url = require('url'); 
const http = require('http');
const path=require('path');

http.createServer((req, res) => { 
    
    const parsedUrl = url.parse(req.url, true);
    const date = new Date().toLocaleString(); 

    const logEntry = `${date} | Path: ${parsedUrl.pathname} : New Request Received\n`;

    fs.appendFile("Log.txt", logEntry, (err) => {
        if (err) console.log("Log write error:", err);
    });

    let filePath='';
    
    switch(parsedUrl.pathname) {
        case '/':
            filePath==path.join(__dirname,'./index.html');
            res.end('Welcome to homepage');
            break;
        case '/aboutUs':
            pathName=path.join(__dirname,'./aboutUs.html');
            res.end('Welcome to About Page');
            break;
        case '/contactUs':
            pathName=path.join(__dirname,'./contactUS.html');
            res.end("Welcome to contact us page");
            break;
        case '/Services':
            pathName=path.join(__dirname,'./Services');
            res.end("Here is our services");
            break;
        default:
            res.end("404 Page Not Found");
            break;
    }

}).listen(5000, 'localhost', (err) => {
    if(err) {
        console.log(err);
    } else {
        console.log("Server is listening on http://localhost:5000");
    }
});
//about us
//contact
//services


// const http = require('http');

// const server = http.createServer((req, res) => {
//     const url = req.url;

//     if (url === '/start') {
//         // 1. User ko batana ki use '/destination' par jana hai
//         res.writeHead(302, {
//             'Location': '/destination'
//         });
//         res.end(); // Response khatam karna zaroori hai
//     } 
//     else if (url === '/destination') {
//         res.writeHead(200, { 'Content-Type': 'text/html' });
//         res.write('<h1>Aap sahi path par navigate ho chuke hain!</h1>');
//         res.end();
//     } 
//     else {
//         res.writeHead(404);
//         res.end('Path Not Found');
//     }
// });

// server.listen(3000, () => {
//     console.log('Server running at http://localhost:3000/start');
// });