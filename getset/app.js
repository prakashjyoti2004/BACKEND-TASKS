const express = require('express');
const app = express();
const cookieParser = require('cookie-parser');

app.use(cookieParser());

// Set Cookie Route
app.get('/set-cookie', (req, res) => {
    res.cookie("Uname", "section FC", {
        maxAge: 24 * 60 * 60 * 1000,
        httpOnly: true,
        secure: false
    });

    res.send("Cookies setup successfully");
});

// Get Cookie Route
app.get('/get-cookie', (req, res) => {
    const data = req.cookies.Uname;
    if(data){
    
    res.send(data);}
});

app.get('/delete-cookie', (req, res) => {
    res.clearCookie("Uname");
    res.send("Cookie deleted successfully");
});

app.listen(4000, () => {
    console.log("Server running on port 4000");
});