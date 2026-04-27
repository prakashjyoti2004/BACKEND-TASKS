// const fs = require("fs")

// fs.readFile("asyncdummmy.txt", "This is the content of this file \nwith newline.", (err)=>{
//     if(err)console.log(err);
//     console.log("file created successfully");
// });


fs.readFile("asyncdummy.txt", "utf-8", (err, data) => {
    if (err) {
        console.log(err);
    } else {
        console.log("File ka data ye hai:", data);
    }
});