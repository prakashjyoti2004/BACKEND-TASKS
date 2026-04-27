const express = require("express");
const fs = require("fs");
const app = express();
const users = require('./users.json');

// Middlewares
app.use(express.json()); // For Postman "raw" JSON
app.use(express.urlencoded({ extended: true })); // For Postman "x-www-form-urlencoded"

app.get('api/users/:id', (req, res) => {
    const id = Number(req.params.id);
    const user = users.find(u => u.id === id);
    return res.json(user || { error: "User not found" });
});

// POST -> Save user
app.post('/api/users/data', (req, res) => {
    const newUser = req.body;
    users.push(newUser);
    fs.writeFile("./users.json", JSON.stringify(users, null, 2), (err) => {
        if (err) return res.status(500).json({ error: "Write failed" });
        return res.json({ msg: "User saved", id: newUser.id });
    });
});


app.delete('/api/users/:id', (req, res) => {
    const id = Number(req.params.id);
    const filteredUsers = users.filter(user => user.id !== id);
    
    fs.writeFile('./users.json', JSON.stringify(filteredUsers, null, 2));
        res.json({ message: "User Deleted" });
    
});

app.patch('/api/users/:id', (req, res) => {
    const id = Number(req.params.id);
    const updates = req.body;

    const usersData = JSON.parse(fs.readFileSync('./users.json', 'utf-8'));

    const updatedUsers = usersData.map(user =>
        user.id == id ? { ...user, ...updates } : user
    );

    fs.writeFileSync('./users.json', JSON.stringify(updatedUsers, null, 2));

    res.json({ message: "User Updated Successfully", id: id });
});


app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});