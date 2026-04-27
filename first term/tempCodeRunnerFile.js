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