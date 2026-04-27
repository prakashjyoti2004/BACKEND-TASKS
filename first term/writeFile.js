const fs = require("fs")

// asynchronous function
fs.writeFile("asyncdummy.txt", "This is the content of this file \nwith newline.", (err)=>{
    if(err)console.log(err);
    console.log("file created successfully");
});


const fs = require("fs")
fs.readFile("asyncdummy.txt", "utf-8", (err, data) => {
    if (err) {
        console.log(err);
    } else {
        console.log("File ka data ye hai:", data);
    }
});




const fs = require('fs');

// 1. Stream banaiye jo ek baar mein sirf 1 character uthaye
const readStream = fs.createReadStream('asyncdummy.txt', { 
    encoding: 'utf8', 
    highWaterMark: 1  // Sabse important: Iska matlab hai 1 Byte (1 Char)
});

// 2. 'data' event: Jab bhi 1 character read hoga, ye function chalega
readStream.on('data', (char) => {
    console.log("Mila:", char);
});

// 3. 'end' event: Jab file khatam ho jayegi
readStream.on('end', () => {
    console.log("Reading Finish!");
});