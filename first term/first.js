// console.log("Hello Friends");

// const fs = require("fs")

// const fd = fs.openSync("test.txt", "w+")
// fs.writeSync(fd, "hello this is the new content \n this is the next line part!")
 


// const bufffeeerrr =Buffer.alloc(50)

// const data=  fs.readsync(fd,bufffeeerrr,0,bufffeeerrr.length,0);

// console.lof(bufffeeerrr.toString(encoding))



const fs = require("fs");

const fd = fs.openSync("dummy.txt", "w");
fs.writeSync(fd, "This is  dummy file \nwith newline.");

fs.close()

const buffer = Buffer.alloc(50);

const data = fs.readSync(fd, buffer, 0, buffer.length, 0);


console.log(buffer.toString("utf-8", 0, data))

fs.closeSync(fd);

const fa = fs.appendFileSync("dummy.txt",'Hello world')



fs.renameSync("dummy.txt","Dummy.txt")

fs.cpSync("Dummy.txt","hehe.txt")

fs.writeFile("dummy.txt","Hello section fc",(err)=>
{
if(err)console.log(err);

console.log("file created successfully")});