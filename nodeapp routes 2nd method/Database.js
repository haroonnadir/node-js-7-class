const mongoose = require('mongoose');
const MONGODB_URL = "mongodb+srv://admin:2YR8VvOJHB6A96to@cluster0.syfdhzw.mongodb.net/?appName=Cluster0.lppi6q3.mongodb.net/personsDB?retryWrites=true&w=majority";

mongoose.connect(MONGODB_URL)
.then(() => console.log("mongodb connected"))
.catch((err) => console.log(err))

module.exports = mongoose