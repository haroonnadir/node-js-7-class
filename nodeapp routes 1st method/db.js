const mongoose = require('mongoose');
const URL = "mongodb+srv://admin:boLrP9U1Q66csEnd@cluster0.lppi6q3.mongodb.net/personsDB?retryWrites=true&w=majority"

mongoose.connect(URL)
.then(() => console.log('Db connected'))
.catch((err) => console.log(err))