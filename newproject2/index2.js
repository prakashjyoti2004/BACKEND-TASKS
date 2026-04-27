const express = require("express");
const fs = require("fs");
const app = express();

const users = require('./users.json');
const { stringify } = require("querystring");

app.get('/api/users/2', (req, res) => {
    return res.json(users);
});

app.get('/userdata/:id',(req,res) => {
    const id = req.params.id;
    console.log(id);
    const userwise = users.find(user => user.id==id)
    return res.json(userwise);
})

app.get('/users', (req, res) => {
    const html = `
        <ul>
            ${users.map((user) => `<li>${user.name}</li>`).join(' ')}
        </ul>
    `;
    res.send(html);
});


// POST -> Save user
app.use(express.urlencoded({ extended: true }));
app.post('/usersdata', (req, res) => {
    const data = req.body;
    users.push(data);
    fs.appendFile("./users.json", JSON.stringify(data), (err) => {
        return res.json({ msg: "User saved ho gaye" });
    });
});

app.delete('/api/users/:id',(req,res)=>{
    const id = Number(req.paramsms.id);
    const users = JSON.parse(fs.readFileSync('./user_400.json','utf-8'));
    const filteredUsers = users.filter(user => user.id !== id);
    fs.writeFileSync('./users_400.json',JSON.stringify(filteredUsers,null,2));
    res.json({message : "User Deleted"});
});

app.patch()
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});