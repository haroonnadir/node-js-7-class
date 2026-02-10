const express = require('express');
const app = express();
const User = require('./model')

// db
require('./Database')

// app
app.use(express.json());


// CRUD Operation
// Create
app.post('/users', async (req,res) => {
    const user = await User.create(req.body);
    res.send(user)
});
// Read
app.get('/', async (req,res) => {
    const user = await User.find();
    res.send(user)
});
// Update
app.put('/user/:id', async (req,res) => {
    const user = await User.findByIdAndUpdate(req.params.id,req.body,{new:true});
    res.send(user)
});
// Delete
app.post('/users/:id', async (req,res) => {
    const user = await User.findByIdAndDelete(req.params.id);
    res.send("user deleted successfully")
});




app.listen(3000, () => console.log("connected to port"))